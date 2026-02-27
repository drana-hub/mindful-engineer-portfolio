import geoip from 'geoip-lite'
import {
  BatchGetItemCommand,
  DynamoDBClient,
  GetItemCommand,
  PutItemCommand,
  QueryCommand,
  UpdateItemCommand,
} from '@aws-sdk/client-dynamodb'
import { marshall, unmarshall } from '@aws-sdk/util-dynamodb'

const dynamo = new DynamoDBClient({})
const tableName = process.env.TABLE_NAME
const allowedOriginsRaw = process.env.ALLOWED_ORIGINS || process.env.ALLOWED_ORIGIN || '*'
const maxRecentLimit = 200

const allowedOrigins = allowedOriginsRaw
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean)

function jsonResponse(statusCode, payload, origin = '*') {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
    body: JSON.stringify(payload),
  }
}

function resolveOrigin(headers = {}) {
  const origin = headers.origin || headers.Origin || ''
  if (allowedOrigins.includes('*')) return '*'
  if (!origin) return allowedOrigins[0] || '*'
  if (allowedOrigins.includes(origin)) return origin
  return allowedOrigins[0] || '*'
}

function getMethod(event) {
  return event.requestContext?.http?.method || event.httpMethod || 'GET'
}

function getPath(event) {
  return event.rawPath || event.path || '/'
}

function getClientIp(event) {
  const sourceIp = event.requestContext?.http?.sourceIp
  if (sourceIp) return sourceIp

  const forwardedFor = event.headers?.['x-forwarded-for'] || event.headers?.['X-Forwarded-For']
  if (typeof forwardedFor === 'string' && forwardedFor.length > 0) {
    return forwardedFor.split(',')[0].trim()
  }

  return 'unknown'
}

function getLocation(ip) {
  if (!ip || ip === 'unknown' || ip === '127.0.0.1' || ip === '::1') {
    return {
      city: 'Unknown',
      region: 'Unknown',
      country: 'Unknown',
      ll: null,
      timezone: null,
    }
  }

  const geo = geoip.lookup(ip)
  if (!geo) {
    return {
      city: 'Unknown',
      region: 'Unknown',
      country: 'Unknown',
      ll: null,
      timezone: null,
    }
  }

  return {
    city: geo.city || 'Unknown',
    region: geo.region || 'Unknown',
    country: geo.country || 'Unknown',
    ll: geo.ll || null,
    timezone: geo.timezone || null,
  }
}

function parseBody(event) {
  if (!event.body) return {}
  try {
    return JSON.parse(event.body)
  } catch {
    return {}
  }
}

function dayKey(date) {
  return date.toISOString().slice(0, 10)
}

function monthKey(date) {
  return date.toISOString().slice(0, 7)
}

function isoWeekKey(dateInput) {
  const date = new Date(Date.UTC(dateInput.getUTCFullYear(), dateInput.getUTCMonth(), dateInput.getUTCDate()))
  const dayNumber = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - dayNumber)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const week = Math.ceil((((date - yearStart) / 86400000) + 1) / 7)
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`
}

async function incrementCounter(counterType, bucket, nowIso) {
  await dynamo.send(
    new UpdateItemCommand({
      TableName: tableName,
      Key: marshall({ pk: 'STATS', sk: `${counterType}#${bucket}` }),
      UpdateExpression: 'ADD #count :inc SET #updatedAt = :updatedAt',
      ExpressionAttributeNames: {
        '#count': 'count',
        '#updatedAt': 'updatedAt',
      },
      ExpressionAttributeValues: marshall({
        ':inc': 1,
        ':updatedAt': nowIso,
      }),
    })
  )
}

async function recordRequest(event) {
  const body = parseBody(event)
  const now = new Date()
  const nowIso = now.toISOString()
  const ip = getClientIp(event)
  const location = getLocation(ip)
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const ttlEpochSeconds = Math.floor((Date.now() + 1000 * 60 * 60 * 24 * 30) / 1000)

  const entry = {
    pk: 'EVENT',
    sk: `${nowIso}#${id}`,
    id,
    timestamp: nowIso,
    method: body.method || event.requestContext?.http?.method || 'GET',
    path: body.path || '/',
    ip,
    userAgent: event.headers?.['user-agent'] || event.headers?.['User-Agent'] || 'Unknown',
    location,
    ttl: ttlEpochSeconds,
  }

  await dynamo.send(new PutItemCommand({ TableName: tableName, Item: marshall(entry) }))

  await Promise.all([
    incrementCounter('DAY', dayKey(now), nowIso),
    incrementCounter('WEEK', isoWeekKey(now), nowIso),
    incrementCounter('MONTH', monthKey(now), nowIso),
    incrementCounter('TOTAL', 'ALL', nowIso),
  ])

  return entry
}

async function getStats() {
  const now = new Date()
  const keys = [
    { pk: 'STATS', sk: `DAY#${dayKey(now)}` },
    { pk: 'STATS', sk: `WEEK#${isoWeekKey(now)}` },
    { pk: 'STATS', sk: `MONTH#${monthKey(now)}` },
    { pk: 'STATS', sk: 'TOTAL#ALL' },
  ]

  const response = await dynamo.send(
    new BatchGetItemCommand({
      RequestItems: {
        [tableName]: {
          Keys: keys.map((key) => marshall(key)),
        },
      },
    })
  )

  const byKey = new Map(
    (response.Responses?.[tableName] || []).map((item) => {
      const parsed = unmarshall(item)
      return [parsed.sk, parsed.count || 0]
    })
  )

  return {
    day: byKey.get(`DAY#${dayKey(now)}`) || 0,
    week: byKey.get(`WEEK#${isoWeekKey(now)}`) || 0,
    month: byKey.get(`MONTH#${monthKey(now)}`) || 0,
    total: byKey.get('TOTAL#ALL') || 0,
    generatedAt: now.toISOString(),
  }
}

async function getRecentRequests(limit) {
  const safeLimit = Number.isFinite(limit) ? Math.min(Math.max(limit, 1), maxRecentLimit) : 100
  const response = await dynamo.send(
    new QueryCommand({
      TableName: tableName,
      KeyConditionExpression: 'pk = :pk',
      ExpressionAttributeValues: marshall({ ':pk': 'EVENT' }),
      ScanIndexForward: false,
      Limit: safeLimit,
    })
  )

  return (response.Items || []).map((item) => {
    const record = unmarshall(item)
    return {
      id: record.id,
      timestamp: record.timestamp,
      method: record.method,
      path: record.path,
      ip: record.ip,
      userAgent: record.userAgent,
      location: record.location,
    }
  })
}

export const handler = async (event) => {
  const method = getMethod(event)
  const path = getPath(event)
  const origin = resolveOrigin(event.headers)

  if (!tableName) {
    return jsonResponse(500, { message: 'TABLE_NAME is not configured' }, origin)
  }

  if (method === 'OPTIONS') {
    return jsonResponse(200, { ok: true }, origin)
  }

  try {
    if (method === 'GET' && path === '/api/health') {
      return jsonResponse(200, { status: 'ok' }, origin)
    }

    if (method === 'POST' && path === '/api/collect') {
      const entry = await recordRequest(event)
      return jsonResponse(200, { id: entry.id, timestamp: entry.timestamp }, origin)
    }

    if (method === 'GET' && path === '/api/stats') {
      const stats = await getStats()
      return jsonResponse(200, stats, origin)
    }

    if (method === 'GET' && path === '/api/requests') {
      const limit = Number(event.queryStringParameters?.limit || 100)
      const items = await getRecentRequests(limit)
      return jsonResponse(200, { items }, origin)
    }

    return jsonResponse(404, { message: 'Not found' }, origin)
  } catch (error) {
    console.error('Request failed:', error)
    return jsonResponse(500, { message: 'Internal server error' }, origin)
  }
}

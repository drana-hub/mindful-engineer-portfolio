import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import geoip from 'geoip-lite'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const dataDir = path.join(__dirname, 'data')
const dataFile = path.join(dataDir, 'requests.json')

const app = express()
const port = process.env.PORT || 4000

app.set('trust proxy', true)
app.use(cors())
app.use(express.json())

function ensureStorage() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, '[]', 'utf-8')
  }
}

function readLogs() {
  ensureStorage()
  const raw = fs.readFileSync(dataFile, 'utf-8')
  return JSON.parse(raw)
}

function writeLogs(logs) {
  fs.writeFileSync(dataFile, JSON.stringify(logs, null, 2), 'utf-8')
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  return req.ip?.replace('::ffff:', '') || 'unknown'
}

function getLocation(ip) {
  if (!ip || ip === 'unknown' || ip === '127.0.0.1' || ip === '::1') {
    return {
      city: 'Localhost',
      region: 'Localhost',
      country: 'Localhost',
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

function startOfToday(now) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

function startOfWeek(now) {
  const start = startOfToday(now)
  const day = start.getDay()
  const distanceToMonday = (day + 6) % 7
  start.setDate(start.getDate() - distanceToMonday)
  return start
}

function startOfMonth(now) {
  return new Date(now.getFullYear(), now.getMonth(), 1)
}

function isInternalDashboardRequest(req) {
  return req.headers['x-request-tracker-client'] === 'dashboard'
}

app.use((req, res, next) => {
  if (isInternalDashboardRequest(req)) {
    return next()
  }

  const ip = getClientIp(req)
  const location = getLocation(ip)
  const now = new Date()

  const entry = {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: now.toISOString(),
    method: req.method,
    path: req.originalUrl,
    ip,
    userAgent: req.headers['user-agent'] || 'Unknown',
    location,
  }

  const logs = readLogs()
  logs.push(entry)
  writeLogs(logs)

  next()
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/requests', (req, res) => {
  const limit = Number(req.query.limit || 200)
  const logs = readLogs()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, limit)

  res.json({ items: logs })
})

app.get('/api/stats', (req, res) => {
  const logs = readLogs()
  const now = new Date()

  const today = startOfToday(now)
  const week = startOfWeek(now)
  const month = startOfMonth(now)

  let dayCount = 0
  let weekCount = 0
  let monthCount = 0

  for (const item of logs) {
    const timestamp = new Date(item.timestamp)

    if (timestamp >= today) dayCount += 1
    if (timestamp >= week) weekCount += 1
    if (timestamp >= month) monthCount += 1
  }

  res.json({
    day: dayCount,
    week: weekCount,
    month: monthCount,
    total: logs.length,
    generatedAt: now.toISOString(),
  })
})

if (process.env.NODE_ENV === 'production') {
  const distDir = path.join(rootDir, 'dist')
  app.use(express.static(distDir))

  app.get('*', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

app.listen(port, () => {
  ensureStorage()
  console.log(`Request tracker server running on http://localhost:${port}`)
})

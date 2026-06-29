/**
 * Shown on the live dashboards when no backend URL is configured (i.e. local
 * dev without a .env). Explains why there's no live data and how to enable it.
 */
export default function ApiNotice() {
  return (
    <div className="mb-8 rounded-lg border border-line bg-surface p-5">
      <p className="label-mono mb-2 text-muted">local preview</p>
      <p className="text-sm leading-relaxed text-fg/85">
        Live data is served by the deployed AWS Lambda and only loads on the
        published site. To preview it locally, add a{' '}
        <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-xs text-signal">.env</code>{' '}
        file with your Lambda Function URL:
      </p>
      <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-ink p-3 font-mono text-xs text-muted">
        VITE_API_BASE_URL=https://your-id.lambda-url.region.on.aws
      </pre>
    </div>
  )
}

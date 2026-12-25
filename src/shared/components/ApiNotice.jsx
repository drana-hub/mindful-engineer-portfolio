/**
 * Shown on the dashboards when no backend URL is configured. On the published
 * site it explains that live data is offline; in local dev it also shows how
 * to point the page at a backend.
 */
export default function ApiNotice() {
  return (
    <div className="mb-8 rounded-2xl border border-line bg-surface p-5">
      <p className="label-mono mb-2">live data offline</p>
      <p className="text-sm leading-relaxed text-muted">
        This dashboard reads from an AWS Lambda backend that isn&rsquo;t connected right now, so the
        figures below are empty.
      </p>
      {import.meta.env.DEV && (
        <>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            To preview it locally, add a{' '}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-signal">.env</code>{' '}
            file with your Lambda Function URL:
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-line bg-ink p-3 font-mono text-xs text-muted">
            VITE_API_BASE_URL=https://your-id.lambda-url.region.on.aws
          </pre>
        </>
      )}
    </div>
  )
}

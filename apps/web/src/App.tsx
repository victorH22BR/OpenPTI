import { useEffect, useState } from 'react'

type ApiStatus = 'checking' | 'online' | 'offline'

export default function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/v1/health/live', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('API health check failed')
        setApiStatus('online')
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return
        setApiStatus('offline')
      })
    return () => controller.abort()
  }, [])

  const statusLabel = { checking: 'Checking API', online: 'API connected', offline: 'API unavailable' }[apiStatus]

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="OpenPTI home">
          <span className="brand-mark" aria-hidden="true">O</span><span>OpenPTI</span>
        </a>
        <span className={`connection ${apiStatus}`} role="status"><span className="status-dot" />{statusLabel}</span>
      </header>
      <section className="welcome" aria-labelledby="welcome-heading">
        <p className="eyebrow">CLINICAL WORKSPACE</p>
        <h1 id="welcome-heading">A clearer view of care.</h1>
        <p className="intro">OpenPTI brings multidisciplinary care planning and clinical documentation together in a private workspace for your team.</p>
        <div className="foundation-card">
          <div className="card-icon" aria-hidden="true">✳</div>
          <div>
            <h2>Your workspace is being prepared</h2>
            <p>Identity and patient records will be available in a later development phase.</p>
          </div>
          <span className="phase-badge">FOUNDATION</span>
        </div>
      </section>
      <footer>Private by design <span aria-hidden="true">·</span> Built for multidisciplinary care</footer>
    </main>
  )
}

import { useEffect, useState } from 'react'
import './App.css'

// Same-origin /api avoids CORS (proxied by Netlify in prod, Vite in dev)
const API_URL = import.meta.env.VITE_API_URL || '/api'

function App() {
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchHello() {
      setLoading(true)
      setError(null)
      const url = API_URL.endsWith('/') ? API_URL.slice(0, -1) : API_URL
      const maxAttempts = 3

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        if (cancelled) return
        try {
          const controller = new AbortController()
          const timeout = setTimeout(() => controller.abort(), 90_000)
          const res = await fetch(url, { signal: controller.signal })
          clearTimeout(timeout)
          if (!res.ok) {
            throw new Error(`Backend returned ${res.status}`)
          }
          const data = await res.json()
          if (!cancelled) {
            setMessage(data.message)
            setError(null)
          }
          break
        } catch (err) {
          if (attempt === maxAttempts && !cancelled) {
            setError(
              err.name === 'AbortError'
                ? 'Request timed out — Render may be waking up. Try Refresh.'
                : err.message || 'Could not reach the backend',
            )
          } else if (!cancelled) {
            await new Promise((r) => setTimeout(r, 2000))
          }
        }
      }
      if (!cancelled) {
        setLoading(false)
      }
    }

    fetchHello()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="app">
      <h1>Hello World</h1>
      <p className="subtitle">Message from your FastAPI backend on Render</p>

      <section className="card" aria-live="polite">
        {loading && <p className="status">Loading…</p>}
        {!loading && error && (
          <p className="status error">
            {error}
            <span className="hint">
              The app loads the API via <code>/api</code> (proxied to Render).
              First load on free Render can take ~30s — try Refresh.
            </span>
          </p>
        )}
        {!loading && !error && message && (
          <p className="message">{message}</p>
        )}
      </section>

      <button
        type="button"
        className="refresh"
        disabled={loading}
        onClick={() => window.location.reload()}
      >
        Refresh
      </button>

      <p className="api-url">
        API: <code>{API_URL}</code>
      </p>
    </main>
  )
}

export default App

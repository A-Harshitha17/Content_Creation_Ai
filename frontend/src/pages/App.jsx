import React, { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '../components/Sidebar'
import BlogPage from './BlogPage'
import SocialPage from './SocialPage'
import ProductPage from './ProductPage'
import ImagePage from './ImagePage'
import IdeasPage from './IdeasPage'
import { checkHealth } from '../utils/api'

const pages = {
  blog: BlogPage,
  social: SocialPage,
  product: ProductPage,
  image: ImagePage,
  ideas: IdeasPage,
}

export default function App() {
  const [active, setActive] = useState('blog')
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    let cancelled = false

    const classify = (data) => {
      if (data?.openai_configured) return 'online'
      return 'online_no_key'
    }

    const ping = async (attempt) => {
      try {
        const res = await checkHealth()
        if (!cancelled) setApiStatus(classify(res.data))
      } catch {
        if (cancelled) return
        if (attempt < 5) {
          setTimeout(() => ping(attempt + 1), 600)
        } else {
          setApiStatus('offline')
        }
      }
    }

    ping(0)
    return () => {
      cancelled = true
    }
  }, [])

  const Page = pages[active]

  const statusDot =
    apiStatus === 'online'
      ? 'var(--accent-emerald)'
      : apiStatus === 'online_no_key'
        ? 'var(--accent-amber)'
        : apiStatus === 'offline'
          ? 'var(--accent-rose)'
          : '#888'

  const statusLabel =
    apiStatus === 'checking'
      ? 'Connecting…'
      : apiStatus === 'online'
        ? 'Online · AI ready'
        : apiStatus === 'online_no_key'
          ? 'Online · set API key in backend/.env'
          : 'Offline — start backend on port 8000'

  return (
    <div className="app-shell">
      <div className="orb orb-1" aria-hidden />
      <div className="orb orb-2" aria-hidden />
      <div className="grid-floor" aria-hidden />

      <Sidebar active={active} onSelect={setActive} />

      <main className="app-main">
        <header className="app-topbar">
          <motion.div
            className="app-brand-chip"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="app-brand-chip-label">Studio</span>
            <span className="app-brand-chip-title">NexGen AI</span>
          </motion.div>

          <motion.div
            className="api-pill"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <motion.span
              className="api-pill-dot"
              style={{ background: statusDot }}
              animate={
                apiStatus === 'online' || apiStatus === 'online_no_key'
                  ? { scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }
                  : {}
              }
              transition={{ duration: 2.2, repeat: apiStatus === 'online' || apiStatus === 'online_no_key' ? Infinity : 0 }}
            />
            <span className="api-pill-text">{statusLabel}</span>
          </motion.div>
        </header>

        <div className="app-content">
          <AnimatePresence mode="wait">
            {apiStatus === 'offline' && (
              <motion.div
                key="offline"
                role="alert"
                className="banner banner-offline"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <strong>Backend unreachable.</strong> From{' '}
                <code className="inline-code">content-ai/backend</code> run:{' '}
                <code className="inline-code">.\venv\Scripts\python.exe -m uvicorn main:app --reload --host 127.0.0.1 --port 8000</code>
                <span className="banner-hint"> Keep this terminal open, then refresh the page.</span>
              </motion.div>
            )}

            {apiStatus === 'online_no_key' && (
              <motion.div
                key="nokey"
                className="banner banner-key"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <strong>OpenAI API key.</strong> Copy{' '}
                <code className="inline-code">.env.example</code> to <code className="inline-code">.env</code> in{' '}
                <code className="inline-code">content-ai/backend</code>, set{' '}
                <code className="inline-code">OPENAI_API_KEY=sk-…</code>, then restart uvicorn.
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="page-frame"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <Page />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            borderRadius: 12,
            boxShadow: 'var(--shadow-float)',
          },
        }}
      />
    </div>
  )
}

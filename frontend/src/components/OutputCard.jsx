import React, { useState } from 'react'
import { Copy, Check, Download } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function OutputCard({ result, type }) {
  const [copied, setCopied] = useState(false)

  if (!result) return null

  const handleCopy = () => {
    navigator.clipboard.writeText(result.content || result.ideas || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([result.content || result.ideas || ''], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `content-${Date.now()}.txt`
    a.click()
  }

  return (
    <div className="fade-up-2" style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
      marginTop: 24
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(255,255,255,0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-emerald)', animation: 'glow-pulse 2s infinite' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: 'var(--text-secondary)' }}>
            Generated Output
          </span>
        </div>
        {type !== 'image' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleCopy} style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px',
              borderRadius: 8, background: copied ? 'rgba(104,211,145,0.1)' : 'var(--bg-hover)',
              border: `1px solid ${copied ? 'rgba(104,211,145,0.3)' : 'var(--border)'}`,
              color: copied ? 'var(--accent-emerald)' : 'var(--text-secondary)',
              cursor: 'pointer', fontSize: 12, fontWeight: 500, transition: 'var(--transition)'
            }}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <button onClick={handleDownload} style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px',
              borderRadius: 8, background: 'var(--bg-hover)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              cursor: 'pointer', fontSize: 12, fontWeight: 500, transition: 'var(--transition)'
            }}>
              <Download size={13} />
              Save
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: 24 }}>
        {type === 'image' ? (
          <div style={{ textAlign: 'center' }}>
            <img
              src={result.url}
              alt={result.prompt}
              style={{
                maxWidth: '100%', borderRadius: 12,
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-glow)'
              }}
            />
            <p style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>
              {result.prompt}
            </p>
          </div>
        ) : (
          <div style={{
            color: 'var(--text-primary)', lineHeight: 1.8, fontSize: 14,
            fontFamily: 'var(--font-body)'
          }}
            className="markdown-output">
            <ReactMarkdown>{result.content || result.ideas}</ReactMarkdown>
          </div>
        )}
      </div>

      {/* Meta */}
      <div style={{
        padding: '10px 20px', borderTop: '1px solid var(--border)',
        display: 'flex', gap: 16, flexWrap: 'wrap',
        background: 'rgba(0,0,0,0.2)'
      }}>
        {result.generated_at && (
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            Generated: {new Date(result.generated_at).toLocaleTimeString()}
          </span>
        )}
        {result.tone && (
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Tone: {result.tone}</span>
        )}
        {result.platform && (
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Platform: {result.platform}</span>
        )}
      </div>
    </div>
  )
}

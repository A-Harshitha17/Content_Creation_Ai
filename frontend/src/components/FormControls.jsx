import React from 'react'

export function Label({ children }) {
  return (
    <label style={{
      fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)',
      letterSpacing: '0.06em', textTransform: 'uppercase',
      display: 'block', marginBottom: 8
    }}>
      {children}
    </label>
  )
}

export function Input({ value, onChange, placeholder, type = 'text' }) {
  return (
    <input
      type={type}
      className="input-ctrl"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}

export function Textarea({ value, onChange, placeholder, rows = 4 }) {
  return (
    <textarea
      className="input-ctrl"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{ resize: 'vertical', minHeight: 100 }}
    />
  )
}

export function Select({ value, onChange, options }) {
  return (
    <select
      className="input-ctrl"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ cursor: 'pointer', appearance: 'none' }}
    >
      {options.map(o => (
        <option key={o.value} value={o.value} style={{ background: 'var(--bg-deep)' }}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

export function FieldGroup({ children, style = {} }) {
  return <div style={{ marginBottom: 20, ...style }}>{children}</div>
}

export function GenerateButton({ onClick, loading, label = 'Generate', gradient = 'var(--gradient-1)' }) {
  return (
    <button
      type="button"
      className="btn-generate"
      onClick={onClick}
      disabled={loading}
      style={{
        background: loading ? 'var(--bg-hover)' : gradient,
        boxShadow: loading ? 'none' : '0 4px 24px rgba(0,0,0,0.35)',
      }}
    >
      {loading && (
        <span style={{
          width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
          borderTop: '2px solid #fff', borderRadius: '50%',
          display: 'inline-block', animation: 'spin 0.8s linear infinite'
        }} />
      )}
      {loading ? 'Generating...' : label}
    </button>
  )
}

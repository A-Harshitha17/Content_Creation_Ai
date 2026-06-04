import React, { useState } from 'react'
import { Image, Sparkles } from 'lucide-react'
import { generateImage } from '../utils/api'
import { Label, Textarea, Select, FieldGroup, GenerateButton } from '../components/FormControls'
import OutputCard from '../components/OutputCard'
import toast from 'react-hot-toast'

const styleOptions = [
  { value: 'realistic', label: '📷 Photorealistic', desc: 'High-detail photography look' },
  { value: 'artistic', label: '🎨 Digital Art', desc: 'Painterly & artistic style' },
  { value: 'minimalist', label: '⬜ Minimalist', desc: 'Clean, simple composition' },
  { value: 'cinematic', label: '🎬 Cinematic', desc: 'Dramatic movie-still look' },
]

export default function ImagePage() {
  const [form, setForm] = useState({ prompt: '', style: 'realistic', size: '1024x1024' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const handleGenerate = async () => {
    if (!form.prompt.trim()) return toast.error('Please describe the image')
    setLoading(true)
    try {
      const res = await generateImage(form)
      setResult(res.data)
      toast.success('Image generated!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Image generation failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: 'linear-gradient(135deg,#fc8181,#b794f4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 24px rgba(252,129,129,0.3)'
        }}>
          <Image size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 850,
            fontSize: 'clamp(22px, 2.2vw, 30px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            margin: 0
          }}>Image Creator</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 4, lineHeight: 1.4, maxWidth: 640 }}>DALL-E 3 powered image generation</p>
        </div>
      </div>

      {/* Style Selector */}
      <FieldGroup>
        <Label>Visual Style</Label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {styleOptions.map(s => (
            <button key={s.value} onClick={() => set('style')(s.value)} style={{
              padding: '14px 16px', borderRadius: 12, textAlign: 'left',
              background: form.style === s.value ? 'rgba(183,148,244,0.12)' : 'var(--bg-card)',
              border: `1px solid ${form.style === s.value ? 'rgba(183,148,244,0.4)' : 'var(--border)'}`,
              cursor: 'pointer', transition: 'var(--transition)'
            }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: form.style === s.value ? 'var(--accent-violet)' : 'var(--text-primary)', marginBottom: 3 }}>
                {s.label}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.desc}</div>
            </button>
          ))}
        </div>
      </FieldGroup>

      <FieldGroup>
        <Label>Image Description *</Label>
        <Textarea value={form.prompt} onChange={set('prompt')} rows={4}
          placeholder="Describe your image in detail...&#10;e.g. A futuristic city at sunset with flying cars and neon lights, ultra-detailed" />
      </FieldGroup>

      <FieldGroup>
        <Label>Size</Label>
        <Select value={form.size} onChange={set('size')} options={[
          { value: '1024x1024', label: '⬛ 1024×1024 (Square)' },
          { value: '1792x1024', label: '🖼 1792×1024 (Landscape)' },
          { value: '1024x1792', label: '📱 1024×1792 (Portrait)' },
        ]} />
      </FieldGroup>

      <GenerateButton onClick={handleGenerate} loading={loading} label="✦ Generate Image" gradient="linear-gradient(135deg,#fc8181,#b794f4)" />
      {loading && (
        <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--text-muted)' }}>
          <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />
          DALL-E 3 is creating your image… this may take 10–20 seconds
        </p>
      )}
      <OutputCard result={result} type="image" />
    </div>
  )
}

import React, { useState } from 'react'
import { Share2 } from 'lucide-react'
import { generateSocial } from '../utils/api'
import { Label, Input, Select, FieldGroup, GenerateButton } from '../components/FormControls'
import OutputCard from '../components/OutputCard'
import toast from 'react-hot-toast'

const platforms = [
  { value: 'instagram', label: '📸 Instagram', color: '#E1306C' },
  { value: 'twitter', label: '🐦 Twitter / X', color: '#1DA1F2' },
  { value: 'linkedin', label: '💼 LinkedIn', color: '#0A66C2' },
  { value: 'facebook', label: '👥 Facebook', color: '#1877F2' },
]

export default function SocialPage() {
  const [form, setForm] = useState({ topic: '', platform: 'instagram', tone: 'engaging', hashtags: true })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const handleGenerate = async () => {
    if (!form.topic.trim()) return toast.error('Please enter a topic')
    setLoading(true)
    try {
      const res = await generateSocial(form)
      setResult(res.data)
      toast.success('Caption generated!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Generation failed')
    } finally { setLoading(false) }
  }

  const selectedPlatform = platforms.find(p => p.value === form.platform)

  return (
    <div className="fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: 'var(--gradient-2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 24px rgba(246,173,85,0.3)'
        }}>
          <Share2 size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 850,
            fontSize: 'clamp(22px, 2.2vw, 30px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            margin: 0
          }}>Social Media</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 4, lineHeight: 1.4, maxWidth: 640 }}>Platform-optimized captions with hashtags</p>
        </div>
      </div>

      {/* Platform Tabs */}
      <div style={{ display: 'flex', gap: 8, marginTop: 24, marginBottom: 20 }}>
        {platforms.map(p => (
          <button key={p.value} onClick={() => set('platform')(p.value)} style={{
            padding: '8px 16px', borderRadius: 99,
            background: form.platform === p.value ? p.color + '22' : 'var(--bg-card)',
            border: `1px solid ${form.platform === p.value ? p.color + '66' : 'var(--border)'}`,
            color: form.platform === p.value ? p.color : 'var(--text-secondary)',
            cursor: 'pointer', fontSize: 13, fontWeight: form.platform === p.value ? 600 : 400,
            transition: 'var(--transition)'
          }}>
            {p.label}
          </button>
        ))}
      </div>

      <FieldGroup>
        <Label>Topic / Subject *</Label>
        <Input value={form.topic} onChange={set('topic')} placeholder={`What's your ${form.platform} post about?`} />
      </FieldGroup>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <FieldGroup>
          <Label>Tone</Label>
          <Select value={form.tone} onChange={set('tone')} options={[
            { value: 'engaging', label: '🔥 Engaging' },
            { value: 'inspirational', label: '✨ Inspirational' },
            { value: 'funny', label: '😂 Funny' },
            { value: 'promotional', label: '📣 Promotional' },
            { value: 'educational', label: '📚 Educational' },
          ]} />
        </FieldGroup>
        <FieldGroup>
          <Label>Include Hashtags</Label>
          <Select value={form.hashtags ? 'yes' : 'no'} onChange={v => set('hashtags')(v === 'yes')} options={[
            { value: 'yes', label: '# Yes, add hashtags' },
            { value: 'no', label: '✗ No hashtags' },
          ]} />
        </FieldGroup>
      </div>

      <GenerateButton onClick={handleGenerate} loading={loading} label={`✦ Generate ${selectedPlatform?.label || ''} Post`} gradient="var(--gradient-2)" />
      <OutputCard result={result} type="social" />
    </div>
  )
}

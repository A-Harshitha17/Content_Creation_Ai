import React, { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import { generateIdeas } from '../utils/api'
import { Label, Input, Select, FieldGroup, GenerateButton } from '../components/FormControls'
import OutputCard from '../components/OutputCard'
import toast from 'react-hot-toast'

export default function IdeasPage() {
  const [form, setForm] = useState({ topic: '', content_type: 'blog' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const handleGenerate = async () => {
    if (!form.topic.trim()) return toast.error('Please enter a niche/topic')
    setLoading(true)
    try {
      const res = await generateIdeas(form)
      setResult(res.data)
      toast.success('10 ideas generated!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Generation failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: 'linear-gradient(135deg,#b794f4,#63b3ed)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 24px rgba(183,148,244,0.3)'
        }}>
          <Lightbulb size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 850,
            fontSize: 'clamp(22px, 2.2vw, 30px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            margin: 0
          }}>Idea Generator</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 4, lineHeight: 1.4, maxWidth: 640 }}>10 fresh content ideas in seconds</p>
        </div>
      </div>

      <FieldGroup>
        <Label>Niche / Topic *</Label>
        <Input value={form.topic} onChange={set('topic')} placeholder="e.g. Fitness for busy moms, Crypto investing, Plant-based cooking..." />
      </FieldGroup>

      <FieldGroup>
        <Label>Content Type</Label>
        <Select value={form.content_type} onChange={set('content_type')} options={[
          { value: 'blog', label: '📝 Blog Posts' },
          { value: 'youtube', label: '▶️ YouTube Videos' },
          { value: 'instagram', label: '📸 Instagram Reels/Posts' },
          { value: 'podcast', label: '🎙️ Podcast Episodes' },
          { value: 'newsletter', label: '📧 Newsletter Issues' },
        ]} />
      </FieldGroup>

      <GenerateButton onClick={handleGenerate} loading={loading} label="✦ Generate 10 Ideas" gradient="linear-gradient(135deg,#b794f4,#63b3ed)" />
      <OutputCard result={result} type="ideas" />
    </div>
  )
}

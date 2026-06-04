import React, { useState } from 'react'
import { FileText } from 'lucide-react'
import { generateBlog } from '../utils/api'
import { Label, Input, Textarea, Select, FieldGroup, GenerateButton } from '../components/FormControls'
import OutputCard from '../components/OutputCard'
import toast from 'react-hot-toast'

export default function BlogPage() {
  const [form, setForm] = useState({ topic: '', tone: 'professional', length: 'medium', keywords: '' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const handleGenerate = async () => {
    if (!form.topic.trim()) return toast.error('Please enter a topic')
    setLoading(true)
    try {
      const res = await generateBlog(form)
      setResult(res.data)
      toast.success('Blog post generated!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Generation failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="fade-up">
      <PageHeader icon={FileText} title="Blog Writer" desc="Generate full blog posts with SEO-optimized structure" gradient="var(--gradient-1)" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 24 }}>
        <FieldGroup>
          <Label>Blog Topic *</Label>
          <Input value={form.topic} onChange={set('topic')} placeholder="e.g. The Future of AI in Healthcare" />
        </FieldGroup>
        <FieldGroup>
          <Label>Keywords (optional)</Label>
          <Input value={form.keywords} onChange={set('keywords')} placeholder="e.g. machine learning, diagnosis, 2024" />
        </FieldGroup>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <FieldGroup>
          <Label>Tone</Label>
          <Select value={form.tone} onChange={set('tone')} options={[
            { value: 'professional', label: '🎯 Professional' },
            { value: 'casual', label: '😊 Casual & Friendly' },
            { value: 'educational', label: '📚 Educational' },
            { value: 'persuasive', label: '💡 Persuasive' },
            { value: 'humorous', label: '😄 Humorous' },
          ]} />
        </FieldGroup>
        <FieldGroup>
          <Label>Length</Label>
          <Select value={form.length} onChange={set('length')} options={[
            { value: 'short', label: '📄 Short (300–400 words)' },
            { value: 'medium', label: '📋 Medium (600–800 words)' },
            { value: 'long', label: '📖 Long (1200–1500 words)' },
          ]} />
        </FieldGroup>
      </div>

      <GenerateButton onClick={handleGenerate} loading={loading} label="✦ Generate Blog Post" gradient="var(--gradient-1)" />
      <OutputCard result={result} type="blog" />
    </div>
  )
}

function PageHeader({ icon: Icon, title, desc, gradient }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
      <div style={{
        width: 48, height: 48, borderRadius: 14, background: gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 24px rgba(99,179,237,0.3)'
      }}>
        <Icon size={22} color="#fff" />
      </div>
      <div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 850,
          fontSize: 'clamp(22px, 2.2vw, 30px)',
          letterSpacing: '-0.02em',
          lineHeight: 1.15,
          margin: 0
        }}>{title}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 4, lineHeight: 1.4, maxWidth: 640 }}>{desc}</p>
      </div>
    </div>
  )
}

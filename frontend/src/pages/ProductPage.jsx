import React, { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { generateProduct } from '../utils/api'
import { Label, Input, Textarea, Select, FieldGroup, GenerateButton } from '../components/FormControls'
import OutputCard from '../components/OutputCard'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const [form, setForm] = useState({ product_name: '', features: '', target_audience: 'general', tone: 'persuasive' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const handleGenerate = async () => {
    if (!form.product_name.trim() || !form.features.trim()) return toast.error('Please fill in product name and features')
    setLoading(true)
    try {
      const res = await generateProduct(form)
      setResult(res.data)
      toast.success('Product description generated!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Generation failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14, background: 'var(--gradient-3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 24px rgba(104,211,145,0.3)'
        }}>
          <ShoppingBag size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 850,
            fontSize: 'clamp(22px, 2.2vw, 30px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            margin: 0
          }}>Product Copy</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 4, lineHeight: 1.4, maxWidth: 640 }}>High-converting product descriptions that sell</p>
        </div>
      </div>

      <FieldGroup>
        <Label>Product Name *</Label>
        <Input value={form.product_name} onChange={set('product_name')} placeholder="e.g. AirPods Pro Max, Nike Air Max, etc." />
      </FieldGroup>

      <FieldGroup>
        <Label>Key Features *</Label>
        <Textarea value={form.features} onChange={set('features')} rows={3}
          placeholder="List the main features, benefits, specifications...&#10;e.g. Noise cancellation, 30hr battery, premium leather, etc." />
      </FieldGroup>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <FieldGroup>
          <Label>Target Audience</Label>
          <Select value={form.target_audience} onChange={set('target_audience')} options={[
            { value: 'general', label: '🌍 General Public' },
            { value: 'tech enthusiasts', label: '💻 Tech Enthusiasts' },
            { value: 'professionals', label: '👔 Professionals' },
            { value: 'young adults', label: '🧑 Young Adults' },
            { value: 'luxury buyers', label: '💎 Luxury Buyers' },
          ]} />
        </FieldGroup>
        <FieldGroup>
          <Label>Tone</Label>
          <Select value={form.tone} onChange={set('tone')} options={[
            { value: 'persuasive', label: '💡 Persuasive' },
            { value: 'luxurious', label: '✨ Luxurious' },
            { value: 'technical', label: '⚙️ Technical' },
            { value: 'friendly', label: '😊 Friendly' },
            { value: 'urgent', label: '⚡ Urgent / FOMO' },
          ]} />
        </FieldGroup>
      </div>

      <GenerateButton onClick={handleGenerate} loading={loading} label="✦ Generate Product Description" gradient="var(--gradient-3)" />
      <OutputCard result={result} type="product" />
    </div>
  )
}

'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    const { error } = await supabase.from('contact_messages').insert([form])
    setStatus(error ? 'error' : 'success')
    if (!error) setForm({ name: '', email: '', message: '' })
  }

  return (
    <div style={{ paddingTop: '72px' }}>
      <div style={{ background: 'var(--navy)', padding: '5rem 2rem', textAlign: 'center' }}>
        <span className="section-label" style={{ display: 'block' }}>Get In Touch</span>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>Contact Us</h1>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 2rem', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '2rem', color: 'var(--navy)' }}>We'll Answer All Your Questions</h2>
          {[
            { icon: '📍', label: 'Address', value: 'Harambee Avenue, Nairobi\nP.O. Box 30746-00100, Nairobi' },
            { icon: '📧', label: 'Email', value: 'info@aven.global' },
            { icon: '📞', label: 'Phone', value: '+254 111 971 556' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ width: 48, height: 48, background: 'rgba(201,168,76,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>{item.label}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--white)', padding: '2.5rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.06)' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--navy)' }}>Just Drop Us a Line</h3>
          {status === 'success' ? (
            <div style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid #c9a84c', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✓</div>
              <p style={{ color: 'var(--navy)', fontWeight: 600 }}>Message sent! We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {[
                { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
              ].map(field => (
                <div key={field.name} style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--navy)', marginBottom: '0.4rem' }}>{field.label}</label>
                  <input type={field.type} placeholder={field.placeholder} required value={(form as any)[field.name]} onChange={e => setForm({ ...form, [field.name]: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '6px', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s', background: '#fafafa' }} />
                </div>
              ))}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--navy)', marginBottom: '0.4rem' }}>Message</label>
                <textarea placeholder="How can we help you?" required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '6px', fontSize: '0.9rem', outline: 'none', resize: 'vertical', background: '#fafafa' }} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={status === 'loading'}>
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`@media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  )
}

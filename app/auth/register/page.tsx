'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function RegisterPage() {
  const [form, setForm] = useState({ full_name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { data: { full_name: form.full_name } } })
    if (error) { setError(error.message); setLoading(false) }
    else setSuccess(true)
  }

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 2rem' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.5rem' }}>Join Aven</h1>
          <p style={{ color: 'var(--text-muted)' }}>Create your free account and start learning</p>
        </div>
        <div style={{ background: 'var(--white)', borderRadius: '12px', padding: '2.5rem', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          {success ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✉️</div>
              <h3 style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: '0.75rem' }}>Check Your Email</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>We've sent a confirmation link to <strong>{form.email}</strong>. Click it to activate your account.</p>
            </div>
          ) : (
            <>
              {error && <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '6px', padding: '0.75rem 1rem', marginBottom: '1.5rem', color: '#dc2626', fontSize: '0.875rem' }}>{error}</div>}
              <form onSubmit={handleRegister}>
                {[{ label: 'Full Name', key: 'full_name', type: 'text', ph: 'Your full name' }, { label: 'Email', key: 'email', type: 'email', ph: 'your@email.com' }, { label: 'Password', key: 'password', type: 'password', ph: '••••••••' }].map(f => (
                  <div key={f.key} style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--navy)', marginBottom: '0.4rem' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.ph} required value={(form as any)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '6px', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                ))}
                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>{loading ? 'Creating Account...' : 'Create Account'}</button>
              </form>
              <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Already have an account? <Link href="/auth/login" style={{ color: '#c9a84c', fontWeight: 600 }}>Sign In</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

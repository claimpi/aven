'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); setLoading(false) }
    else router.push('/dashboard')
  }

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 2rem' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.5rem' }}>Welcome Back</h1>
          <p style={{ color: 'var(--text-muted)' }}>Sign in to your Aven account</p>
        </div>
        <div style={{ background: 'var(--white)', borderRadius: '12px', padding: '2.5rem', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          {error && <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '6px', padding: '0.75rem 1rem', marginBottom: '1.5rem', color: '#dc2626', fontSize: '0.875rem' }}>{error}</div>}
          <form onSubmit={handleLogin}>
            {[{ label: 'Email', type: 'email', val: email, set: setEmail, ph: 'your@email.com' }, { label: 'Password', type: 'password', val: password, set: setPassword, ph: '••••••••' }].map(f => (
              <div key={f.label} style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--navy)', marginBottom: '0.4rem' }}>{f.label}</label>
                <input type={f.type} placeholder={f.ph} required value={f.val} onChange={e => f.set(e.target.value)} style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '6px', fontSize: '0.9rem', outline: 'none' }} />
              </div>
            ))}
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Don't have an account? <Link href="/auth/register" style={{ color: '#c9a84c', fontWeight: 600 }}>Register</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

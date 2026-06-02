'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [enrollments, setEnrollments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/auth/login'); return }
      setUser(user)
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(profile)
      const { data: enr } = await supabase.from('enrollments').select('*, courses(*)').eq('user_id', user.id)
      setEnrollments(enr || [])
      setLoading(false)
    }
    load()
  }, [router])

  const handleSignOut = async () => { await supabase.auth.signOut(); router.push('/') }

  if (loading) return <div style={{ paddingTop: '72px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ color: 'var(--text-muted)' }}>Loading...</div></div>

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--cream)' }}>
      <div style={{ background: 'var(--navy)', padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Welcome back</p>
            <h1 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 700 }}>{profile?.full_name || user?.email}</h1>
          </div>
          <button onClick={handleSignOut} className="btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 1.2rem' }}>Sign Out</button>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '3rem auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { label: 'Enrolled Courses', value: enrollments.length },
            { label: 'In Progress', value: enrollments.length },
            { label: 'Completed', value: 0 },
            { label: 'Certificates', value: 0 },
          ].map(stat => (
            <div key={stat.label} style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.06)', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', fontWeight: 900, color: '#c9a84c', lineHeight: 1 }}>{stat.value}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '1.5rem' }}>My Courses</h2>
        {enrollments.length === 0 ? (
          <div style={{ background: 'var(--white)', borderRadius: '10px', padding: '3rem', textAlign: 'center', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎓</div>
            <h3 style={{ color: 'var(--navy)', fontWeight: 700, marginBottom: '0.75rem' }}>No courses yet</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Browse our catalogue and enroll in your first course.</p>
            <Link href="/courses" className="btn-primary">Explore Courses</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {enrollments.map((e: any) => (
              <div key={e.id} style={{ background: 'var(--white)', borderRadius: '8px', padding: '1.5rem', border: '1px solid rgba(0,0,0,0.06)' }}>
                <h4 style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: '0.5rem' }}>{e.courses?.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Enrolled {new Date(e.enrolled_at).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

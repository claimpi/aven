import Link from 'next/link'
import { supabase } from '@/lib/supabase'

async function getCourses() {
  const { data } = await supabase.from('courses').select('*').eq('is_published', true).order('created_at', { ascending: false })
  return data || []
}

export default async function CoursesPage() {
  const courses = await getCourses()

  const icons: Record<string, string> = { Technology: '🤖', Leadership: '🏆', Marketing: '📈', Branding: '💎', Analytics: '📊', Management: '🗂️', Communication: '🗣️' }

  return (
    <div style={{ paddingTop: '72px' }}>
      {/* Header */}
      <div style={{ background: 'var(--navy)', padding: '4rem 2rem', textAlign: 'center' }}>
        <span className="section-label" style={{ display: 'block' }}>Aven Academy</span>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>All Courses</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '1rem', maxWidth: '500px', margin: '1rem auto 0', fontSize: '1rem' }}>Practical, industry-aligned learning designed to turn knowledge into opportunity.</p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          {courses.map((c: any) => (
            <div key={c.slug} className="card">
              <div style={{ height: '200px', background: `linear-gradient(135deg, var(--navy) 0%, #1a3a5c 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <span style={{ fontSize: '3.5rem' }}>{icons[c.category] || '📚'}</span>
                <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(201,168,76,0.9)', padding: '0.25rem 0.75rem', borderRadius: '3px', fontSize: '0.7rem', fontWeight: 700, color: 'var(--navy)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{c.level}</div>
                {c.duration && <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'rgba(0,0,0,0.5)', padding: '0.25rem 0.75rem', borderRadius: '3px', fontSize: '0.75rem', color: '#fff' }}>{c.duration}</div>}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#c9a84c', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{c.category}</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.5rem 0 0.75rem', lineHeight: 1.4, color: 'var(--navy)' }}>{c.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1rem' }}>{c.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div>
                    <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '1.1rem' }}>{c.currency} {c.price}</span>
                    {c.original_price && <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: '0.5rem' }}>{c.currency} {c.original_price}</span>}
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{c.students_count} students</span>
                </div>
                <Link href={`/courses/${c.slug}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', padding: '0.65rem' }}>Enroll Now</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

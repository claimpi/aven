import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function CoursePage({ params }: { params: { slug: string } }) {
  const { data: course } = await supabase.from('courses').select('*').eq('slug', params.slug).single()
  if (!course) notFound()

  const icons: Record<string, string> = { Technology: '🤖', Leadership: '🏆', Marketing: '📈', Branding: '💎', Analytics: '📊', Management: '🗂️', Communication: '🗣️' }

  return (
    <div style={{ paddingTop: '72px' }}>
      <div style={{ background: 'var(--navy)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr auto', gap: '3rem', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#c9a84c', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>{course.category}</span>
            <h1 style={{ color: '#fff', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, margin: '0.75rem 0 1rem', lineHeight: 1.2 }}>{course.title}</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>{course.description}</p>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {[['Level', course.level], ['Duration', course.duration], ['Students', `${course.students_count}+`], ['Lessons', course.lessons_count]].map(([label, val]) => val && (
                <div key={label as string}>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: '12px', padding: '2rem', textAlign: 'center', minWidth: '220px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icons[course.category] || '📚'}</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 900, color: '#c9a84c' }}>{course.currency} {course.price}</div>
            {course.original_price && <div style={{ textDecoration: 'line-through', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>{course.currency} {course.original_price}</div>}
            <Link href="/auth/register" className="btn-gold" style={{ display: 'block', marginTop: '1.5rem', textAlign: 'center' }}>Enroll Now</Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '4rem auto', padding: '0 2rem' }}>
        <div style={{ background: 'var(--white)', borderRadius: '8px', padding: '2.5rem', border: '1px solid rgba(0,0,0,0.06)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--navy)' }}>About This Course</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>{course.long_description || course.description}</p>
        </div>
      </div>

      <div style={{ background: 'var(--navy)', padding: '4rem 2rem', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Ready to get started?</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem' }}>Join hundreds of students advancing their careers with Aven.</p>
        <Link href="/auth/register" className="btn-gold">Enroll in This Course</Link>
      </div>
    </div>
  )
}

import Link from 'next/link'
import { supabase } from '@/lib/supabase'

async function getPosts() {
  const { data } = await supabase.from('posts').select('*').eq('is_published', true).order('published_at', { ascending: false })
  return data || []
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div style={{ paddingTop: '72px' }}>
      <div style={{ background: 'var(--navy)', padding: '5rem 2rem', textAlign: 'center' }}>
        <span className="section-label" style={{ display: 'block' }}>Insights & Ideas</span>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>The Aven Blog</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '1rem', maxWidth: '460px', margin: '1rem auto 0' }}>Thought leadership, growth strategies, and insights on leadership, tech, and personal development.</p>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 2rem' }}>
        <div style={{ display: 'grid', gap: '2.5rem' }}>
          {posts.map((post: any, i: number) => (
            <article key={post.slug} style={{ display: 'grid', gridTemplateColumns: i === 0 ? '1fr' : '280px 1fr', gap: '2rem', background: 'var(--white)', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)', transition: 'box-shadow 0.3s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 40px rgba(0,0,0,0.08)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = 'none'}
            >
              {i === 0 && (
                <div style={{ height: '260px', background: 'linear-gradient(135deg, var(--navy), #1a4a6e)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '4rem' }}>📖</span>
                </div>
              )}
              {i > 0 && (
                <div style={{ background: 'linear-gradient(135deg, var(--navy), #1a4a6e)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '180px' }}>
                  <span style={{ fontSize: '3rem' }}>📖</span>
                </div>
              )}
              <div style={{ padding: i === 0 ? '2.5rem' : '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.72rem', background: 'rgba(201,168,76,0.15)', color: '#c9a84c', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: '3px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{post.category}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <h2 style={{ fontSize: i === 0 ? '1.6rem' : '1.2rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.3, color: 'var(--navy)' }}>
                  <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>{post.title}</Link>
                </h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} style={{ color: '#c9a84c', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Read More →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

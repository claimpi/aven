import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { data: post } = await supabase.from('posts').select('*').eq('slug', params.slug).single()
  if (!post) notFound()

  return (
    <div style={{ paddingTop: '72px' }}>
      <div style={{ background: 'var(--navy)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.72rem', background: 'rgba(201,168,76,0.2)', color: '#c9a84c', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: '3px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{post.category}</span>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.5rem' }}>{post.title}</h1>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>By {post.author}</div>
        </div>
      </div>

      <div style={{ maxWidth: '760px', margin: '4rem auto', padding: '0 2rem' }}>
        <div style={{ background: 'var(--white)', borderRadius: '10px', padding: '3rem', border: '1px solid rgba(0,0,0,0.06)', lineHeight: 2, color: 'var(--text-muted)', fontSize: '1.05rem' }}>
          {post.content}
        </div>
        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
          <Link href="/blog" style={{ color: '#c9a84c', fontWeight: 700, textDecoration: 'none', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>← Back to Blog</Link>
        </div>
      </div>
    </div>
  )
}

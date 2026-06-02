import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'rgba(255,255,255,0.7)', padding: '5rem 2rem 2rem' }}>
      <style>{`
        .footer-link { color: rgba(255,255,255,0.6); text-decoration: none; font-size: 0.9rem; display: block; margin-bottom: 0.75rem; transition: color 0.2s; }
        .footer-link:hover { color: #c9a84c; }
      `}</style>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
              <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #c9a84c, #0f2040)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.1rem' }}>A</span>
              </div>
              <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.3rem', color: '#fff' }}>Aven <span style={{ color: '#c9a84c', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Global</span></span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              Empowering individuals and brands to grow clearly, advance strategically, and succeed confidently.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.8 }}>
              Harambee Avenue, Nairobi<br />
              info@aven.global<br />
              +254 111 971 556
            </p>
          </div>
          <div>
            <h4 style={{ color: '#c9a84c', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem', fontFamily: 'DM Sans, sans-serif' }}>Explore</h4>
            {[['Courses', '/courses'], ['Personal Development', '/personal-development'], ['Aven Pro', '/pricing'], ['Blog', '/blog'], ['FAQs', '/faqs']].map(([label, href]) => (
              <Link key={href} href={href} className="footer-link">{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ color: '#c9a84c', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem', fontFamily: 'DM Sans, sans-serif' }}>Company</h4>
            {[['Contact Us', '/contact'], ['Privacy Policy', '/privacy']].map(([label, href]) => (
              <Link key={href} href={href} className="footer-link">{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ color: '#c9a84c', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem', fontFamily: 'DM Sans, sans-serif' }}>Newsletter</h4>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.7 }}>Get insights on leadership, growth, and digital skills.</p>
            <NewsletterForm />
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>© {new Date().getFullYear()} Aven Global. All rights reserved.</p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.3)' }}>Grow. Advance. Succeed.</p>
        </div>
      </div>
    </footer>
  )
}

function NewsletterForm() {
  return (
    <form style={{ display: 'flex', gap: '0.5rem' }} action="#" method="post">
      <input type="email" placeholder="your@email.com" required style={{ flex: 1, padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '4px', color: '#fff', fontSize: '0.85rem', outline: 'none' }} />
      <button type="submit" style={{ background: '#c9a84c', color: '#0a1628', border: 'none', padding: '0.6rem 1rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>GO</button>
    </form>
  )
}

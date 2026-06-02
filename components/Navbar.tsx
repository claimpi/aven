'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,22,40,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.2)' : 'none',
      transition: 'all 0.4s ease',
      padding: '0 2rem',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #c9a84c, #0a1628)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.1rem' }}>A</span>
          </div>
          <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.3rem', color: '#fff', letterSpacing: '-0.02em' }}>Aven</span>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', color: '#c9a84c', textTransform: 'uppercase', marginTop: '2px' }}>Global</span>
        </Link>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-nav">
          {[
            { label: 'Courses', href: '/courses' },
            { label: 'Personal Dev', href: '/personal-development' },
            { label: 'Aven Pro', href: '/pricing' },
            { label: 'Blog', href: '/blog' },
            { label: 'Contact', href: '/contact' },
          ].map(item => (
            <Link key={item.href} href={item.href} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', fontWeight: 500, transition: 'color 0.2s', letterSpacing: '0.02em' }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = '#c9a84c'}
              onMouseLeave={e => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.8)'}
            >{item.label}</Link>
          ))}
          <Link href="/auth/login" className="btn-gold" style={{ padding: '0.5rem 1.4rem', fontSize: '0.8rem' }}>Get Started</Link>
        </div>

        <button onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }} className="mobile-menu-btn">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div style={{ background: 'rgba(10,22,40,0.98)', padding: '1.5rem 2rem', borderTop: '1px solid rgba(201,168,76,0.2)' }}>
          {[
            { label: 'Courses', href: '/courses' },
            { label: 'Personal Development', href: '/personal-development' },
            { label: 'Aven Pro', href: '/pricing' },
            { label: 'Blog', href: '/blog' },
            { label: 'Contact', href: '/contact' },
            { label: 'Sign In', href: '/auth/login' },
          ].map(item => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} style={{ display: 'block', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', padding: '0.75rem 0', fontFamily: 'DM Sans, sans-serif', fontSize: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>{item.label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}

'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const courses = [
  { slug: 'ai-automation-for-businesses', title: 'AI & Automation for Businesses', level: 'Intermediate', price: 'KES 12', category: 'Technology', students: 2 },
  { slug: 'leadership-confidence-strategy', title: 'Leadership: Confidence, Strategy & Impact', level: 'All Levels', price: 'KES 1', category: 'Leadership', students: 5 },
  { slug: 'digital-marketing-social-media', title: 'Digital Marketing & Social Media Growth', level: 'Beginner', price: 'KES 2,500', category: 'Marketing', students: 12 },
  { slug: 'brand-strategy-positioning', title: 'Brand Strategy & Positioning for Growth', level: 'Intermediate', price: 'KES 1,800', category: 'Branding', students: 8 },
  { slug: 'data-analytics-business', title: 'Data Analytics for Smarter Business Decisions', level: 'Intermediate', price: 'KES 3,000', category: 'Analytics', students: 6 },
  { slug: 'business-communication-skills', title: 'Business Communication & Client Relations', level: 'Beginner', price: 'KES 1,500', category: 'Communication', students: 14 },
]

const stats = [
  { value: '80K', label: 'Students Enrolled' },
  { value: '80K', label: 'Classes Completed' },
  { value: '80%', label: 'Satisfaction Rate' },
  { value: '80+', label: 'Top Instructors' },
]

const pillars = [
  { title: 'Aven Academy', desc: 'Practical, industry-aligned courses that turn knowledge into capability and capability into opportunity.', icon: '🎓' },
  { title: 'Aven Pro', desc: 'Career development, personal branding, communication mastery, and corporate-ready skills for modern professionals.', icon: '⚡' },
  { title: 'Aven Talks', desc: 'Thought-provoking conversations designed to spark insight, build perspective, and inspire meaningful action.', icon: '🎙️' },
]

export default function Home() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setCount(1), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* HERO */}
      <section style={{ background: 'var(--navy)', minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '8rem 2rem 5rem' }}>
        {/* Background decoration */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: '60%', height: '100%', background: 'radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '40%', height: '50%', background: 'radial-gradient(ellipse at 20% 80%, rgba(15,32,64,0.8) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '20%', right: '10%', width: '300px', height: '300px', border: '1px solid rgba(201,168,76,0.1)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '15%', right: '8%', width: '400px', height: '400px', border: '1px solid rgba(201,168,76,0.05)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div style={{ maxWidth: '700px' }}>
            <span className="section-label">Welcome to Aven Global</span>
            <h1 style={{ color: '#fff', fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 1.1, fontWeight: 900, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Grow. Advance.<br />
              <span style={{ color: '#c9a84c' }}>Succeed</span> as you<br />
              Ascend & Elevate.
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.15rem', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '520px' }}>
              At Aven, we empower individuals and brands to grow clearly, advance strategically, and succeed confidently through world-class courses and coaching.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/courses" className="btn-gold">Explore Courses</Link>
              <Link href="/personal-development" className="btn-outline">Personal Development</Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: 'var(--navy-light)', padding: '3rem 2rem', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {stats.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', fontWeight: 900, color: '#c9a84c', lineHeight: 1 }}>{s.value}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.5rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section style={{ padding: '6rem 2rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label">What We Offer</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700 }}>Three Pillars of Growth</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {pillars.map((p, i) => (
              <div key={p.title} style={{ background: i === 1 ? 'var(--navy)' : 'var(--white)', padding: '2.5rem', borderRadius: '8px', border: `1px solid ${i === 1 ? 'transparent' : 'rgba(0,0,0,0.06)'}`, transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{p.icon}</div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem', color: i === 1 ? '#fff' : 'var(--navy)' }}>{p.title}</h3>
                <p style={{ color: i === 1 ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.95rem' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section style={{ padding: '6rem 2rem', background: 'var(--cream-dark)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div>
            <span className="section-label">About Us</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>Empowering Personal Growth Through Accessible, Transformative Learning</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '1.5rem' }}>
              Aven provides affordable, high-impact remote training designed to elevate personal development, communication, branding, and financial confidence.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '2.5rem' }}>
              Our programs are crafted to help individuals strengthen their skills, unlock new opportunities, and achieve meaningful, long-term growth — anytime, anywhere.
            </p>
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem' }}>
              {['Purpose Discovery', 'Skill Mastery', 'Life Clarity'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 8, height: 8, background: '#c9a84c', borderRadius: '50%' }} />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--navy)' }}>{item}</span>
                </div>
              ))}
            </div>
            <Link href="/personal-development" className="btn-primary">Learn More</Link>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ background: 'var(--navy)', borderRadius: '12px', padding: '3rem', position: 'relative' }}>
              <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, background: '#c9a84c', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, color: 'var(--navy)', fontSize: '1.2rem' }}>80%</span>
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '2rem' }}>Student Satisfaction</div>
              {['Remote & flexible learning', 'Industry-led curriculum', 'Lifetime access to content', 'Global community of learners', 'Certification on completion'].map(feat => (
                <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
                  <div style={{ width: 24, height: 24, background: 'rgba(201,168,76,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: '#c9a84c', fontSize: '0.75rem' }}>✓</span>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .about-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* COURSES */}
      <section style={{ padding: '6rem 2rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-label">Popular Courses</span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 700 }}>Explore Courses Designed<br />to Advance Your Potential</h2>
            </div>
            <Link href="/courses" className="btn-primary">View All Courses</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {courses.slice(0, 3).map(course => (
              <div key={course.slug} className="card">
                <div style={{ height: '180px', background: `linear-gradient(135deg, var(--navy) 0%, #1a3a5c 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <span style={{ fontSize: '3rem' }}>{course.category === 'Technology' ? '🤖' : course.category === 'Leadership' ? '🏆' : course.category === 'Marketing' ? '📈' : '🎯'}</span>
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(201,168,76,0.9)', padding: '0.25rem 0.75rem', borderRadius: '3px', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--navy)' }}>{course.level}</div>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: '#c9a84c', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{course.category}</span>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0.5rem 0 0.75rem', lineHeight: 1.4, color: 'var(--navy)' }}>{course.title}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '1rem' }}>{course.price}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{course.students} students</span>
                  </div>
                  <Link href={`/courses/${course.slug}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', padding: '0.6rem' }}>Enroll Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--navy)', padding: '6rem 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
          <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Aven Pro</span>
          <h2 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>Ready to Build Your Global Influence?</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>From emerging professionals to global brands — Aven Pro gives you the strategy, tools, and dedicated support to dominate your space.</p>
          <Link href="/pricing" className="btn-gold">View Membership Plans</Link>
        </div>
      </section>
    </>
  )
}

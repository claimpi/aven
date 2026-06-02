'use client'
import Link from 'next/link'

const pillars = [
  { title: 'Corporate Growth', icon: '🏢', desc: 'Strategic planning, leadership development and organizational structuring to help businesses scale sustainably. Focuses on aligning teams, optimizing operations and creating long-term growth pathways.' },
  { title: 'Funding & Scaling', icon: '💰', desc: 'Guidance on investment readiness, fundraising strategies, start-up funding, financial modeling and scaling frameworks. Helps startups and founders secure capital and manage the transition from early stage to growth stage.' },
  { title: 'Communication Skills', icon: '🎤', desc: 'Building clear, effective and influential communication across all levels — public speaking, internal messaging, negotiations and stakeholder engagement. Strengthens both personal and executive communication abilities.' },
  { title: 'Sales & Marketing', icon: '📈', desc: 'Creating and optimizing sales engines, customer acquisition strategies, digital marketing and brand storytelling. Ensures businesses attract the right audience, convert effectively and maintain strong customer relationships.' },
  { title: 'Personal Branding', icon: '✨', desc: 'Developing a strong and authentic personal identity that stands out in your industry. Covers thought leadership, online presence, reputation management and positioning to amplify influence and opportunity.' },
  { title: 'Financial Mastery', icon: '📊', desc: 'A complete understanding of business finance — from budgeting and forecasting to cash-flow management, pricing strategy and profitability optimization. Equips founders and professionals with financially sound decision-making tools.' },
]

const testimonials = [
  { text: 'Aven completely transformed how I approach personal growth. The training helped me strengthen my confidence, communicate with clarity, and elevate my professional presence. Truly life-shifting development support.', name: 'Community Member' },
  { text: 'The personal branding program gave me the tools and clarity I needed to position myself as a thought leader. My network and opportunities have expanded dramatically since completing the course.', name: 'Graduate, Personal Branding' },
]

export default function PersonalDevelopmentPage() {
  return (
    <div style={{ paddingTop: '72px' }}>
      <div style={{ background: 'var(--navy)', padding: '5rem 2rem', textAlign: 'center' }}>
        <span className="section-label" style={{ display: 'block' }}>Aven Academy</span>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '1rem' }}>Personal Development</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.8 }}>Six powerful pillars designed to develop the mindset, skills, and strategies for lasting personal and professional growth.</p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          {pillars.map((p, i) => (
            <div key={p.title} style={{ background: i % 3 === 1 ? 'var(--navy)' : 'var(--white)', padding: '2.5rem', borderRadius: '10px', border: `1px solid ${i % 3 === 1 ? 'rgba(201,168,76,0.2)' : 'rgba(0,0,0,0.06)'}`, transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '1.2rem' }}>{p.icon}</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', color: i % 3 === 1 ? '#fff' : 'var(--navy)' }}>{p.title}</h3>
              <p style={{ color: i % 3 === 1 ? 'rgba(255,255,255,0.65)' : 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>{p.desc}</p>
              <a href="https://forms.gle/taDnwMqf77uoXq7C9" target="_blank" rel="noopener noreferrer" className={i % 3 === 1 ? 'btn-gold' : 'btn-primary'} style={{ fontSize: '0.8rem', padding: '0.5rem 1.5rem' }}>Enroll</a>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ background: 'var(--cream-dark)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <span className="section-label" style={{ display: 'block' }}>Testimonials</span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, marginBottom: '3rem' }}>What Aven Community Members Have to Say</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: 'var(--white)', padding: '2rem', borderRadius: '8px', textAlign: 'left', borderLeft: '3px solid #c9a84c' }}>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '1.5rem', fontSize: '0.95rem' }}>"{t.text}"</p>
                <div style={{ fontWeight: 600, color: 'var(--navy)', fontSize: '0.9rem' }}>— {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

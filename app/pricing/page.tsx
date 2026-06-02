import Link from 'next/link'

const plans = [
  {
    name: 'Catalyst',
    price: '$5,000',
    period: 'per year',
    tagline: 'Establish Your Influence.',
    desc: 'Perfect for emerging professionals or local brands ready to step onto the bigger stage.',
    features: [
      'Foundational personal brand audit',
      'Professional brand identity setup (messaging, tone, positioning)',
      'Social media facelift (profile optimization + visual guidelines)',
      '90-day content blueprint',
      'Starter brand photography direction',
      'One strategy session with an Aven brand specialist',
      '24/7 Online Support',
    ],
    highlighted: false,
  },
  {
    name: 'Momentum',
    price: '$10,000',
    period: 'per year',
    tagline: 'Scale Impact & Authority.',
    desc: 'Designed for professionals or brands aiming to scale impact, visibility and authority.',
    features: [
      'Everything in The Catalyst Package',
      'Full brand storytelling development (bio, narrative, signature message)',
      '180-day content strategy with tailored content pillars',
      'Custom visual brand kit (colors, typography, hero imagery)',
      'Personal website or portfolio optimization',
      'Two deep-dive strategy sessions with the Aven team',
      'Monthly strategy + performance review calls for 1 year',
      'Dedicated Aven brand director',
      'Monetization roadmap (products, partnerships, events, funnels)',
    ],
    highlighted: true,
  },
  {
    name: 'Global Dominance',
    price: '$30,000',
    period: 'per year',
    tagline: 'Go Global. Build Legacy.',
    desc: 'A flagship transformation for brands and professionals ready to go global.',
    features: [
      'Everything in The Momentum Package',
      'Full global positioning strategy (market analysis, niche domination)',
      'Complete brand ecosystem build (visual + verbal identity)',
      '1 year elite content production strategy + templates',
      'PR & media launch blueprint (headlines, press angles, outreach)',
      'High-impact video concepts + storytelling scripts',
      'Monetization roadmap (products, partnerships, events, funnels)',
      'Dedicated Aven brand director overseeing entire transformation',
      'Monthly strategy + performance review calls for 1 year',
    ],
    highlighted: false,
  },
]

export default function PricingPage() {
  return (
    <div style={{ paddingTop: '72px' }}>
      <div style={{ background: 'var(--navy)', padding: '5rem 2rem', textAlign: 'center' }}>
        <span className="section-label" style={{ display: 'block' }}>Aven Pro</span>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '1rem' }}>Great Membership Plans</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>Choose the plan that matches your ambition. Every package is built to accelerate your growth and establish your authority.</p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
          {plans.map(plan => (
            <div key={plan.name} style={{
              background: plan.highlighted ? 'var(--navy)' : 'var(--white)',
              border: plan.highlighted ? '2px solid #c9a84c' : '1px solid rgba(0,0,0,0.08)',
              borderRadius: '12px',
              padding: '2.5rem',
              position: 'relative',
              transform: plan.highlighted ? 'scale(1.04)' : 'scale(1)',
              boxShadow: plan.highlighted ? '0 30px 60px rgba(0,0,0,0.2)' : 'none',
            }}>
              {plan.highlighted && (
                <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: '#c9a84c', color: 'var(--navy)', padding: '0.3rem 1.5rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Most Popular</div>
              )}
              <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: '0.5rem' }}>{plan.name}</h3>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', fontWeight: 900, color: plan.highlighted ? '#fff' : 'var(--navy)' }}>{plan.price}</span>
                <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '0.5rem' }}>{plan.period}</span>
              </div>
              <p style={{ fontWeight: 700, color: plan.highlighted ? '#c9a84c' : 'var(--navy)', marginBottom: '0.5rem' }}>{plan.tagline}</p>
              <p style={{ color: plan.highlighted ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '2rem' }}>{plan.desc}</p>
              <div style={{ marginBottom: '2rem' }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 20, height: 20, background: 'rgba(201,168,76,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                      <span style={{ color: '#c9a84c', fontSize: '0.65rem', fontWeight: 900 }}>✓</span>
                    </div>
                    <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.75)' : 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className={plan.highlighted ? 'btn-gold' : 'btn-primary'} style={{ display: 'block', textAlign: 'center' }}>Select Plan</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

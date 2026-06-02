'use client'
import { useState } from 'react'

const faqs = [
  { q: 'What kind of courses does Aven offer?', a: 'Aven offers practical courses in Leadership, AI & Automation, Digital Marketing, Brand Strategy, Data Analytics, Project Management, and Business Communication — all designed to deliver real-world skills and career advancement.' },
  { q: 'How are courses delivered?', a: 'All Aven courses are delivered online with lifetime access. You can learn at your own pace from anywhere in the world. Some courses include live sessions and community interaction.' },
  { q: 'What is Aven Pro?', a: 'Aven Pro is our premium brand and career coaching membership, offering dedicated brand directors, strategy sessions, content blueprints, and monetization roadmaps. Plans start at $5,000/year.' },
  { q: 'Are the courses certified?', a: 'Yes, upon completion of a course you receive an Aven certificate of completion that you can share on LinkedIn or include in your professional portfolio.' },
  { q: 'What payment methods are accepted?', a: 'We accept M-Pesa, major credit/debit cards, and bank transfers. Courses are priced in Kenyan Shillings (KES) unless otherwise stated.' },
  { q: 'Can I get a refund?', a: 'We offer a 7-day money-back guarantee on all courses if you are not satisfied with your purchase. Please contact info@aven.global to initiate a refund.' },
  { q: 'How do I contact Aven support?', a: 'You can reach us via email at info@aven.global, by phone at +254 111 971 556, or through the Contact page. Our team typically responds within 24 hours.' },
  { q: 'Do you offer corporate or group training?', a: 'Yes! We offer bespoke corporate training and group enrollment for teams and organisations. Contact us to discuss a custom training programme tailored to your organisation\'s needs.' },
]

export default function FAQsPage() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div style={{ paddingTop: '72px' }}>
      <div style={{ background: 'var(--navy)', padding: '5rem 2rem', textAlign: 'center' }}>
        <span className="section-label" style={{ display: 'block' }}>Help Center</span>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>Frequently Asked Questions</h1>
      </div>
      <div style={{ maxWidth: '800px', margin: '5rem auto', padding: '0 2rem' }}>
        {faqs.map((faq, i) => (
          <div key={i} style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', marginBottom: '0' }}>
            <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', padding: '1.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', gap: '1rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '1rem', fontFamily: 'Playfair Display, serif' }}>{faq.q}</span>
              <span style={{ color: '#c9a84c', fontSize: '1.2rem', flexShrink: 0, transition: 'transform 0.2s', transform: open === i ? 'rotate(45deg)' : 'none' }}>+</span>
            </button>
            {open === i && <div style={{ paddingBottom: '1.5rem', color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.95rem' }}>{faq.a}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

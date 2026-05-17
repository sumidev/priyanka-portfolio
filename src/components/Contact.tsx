import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Zap } from 'lucide-react'
import { profile } from '../data/portfolio'
import { fadeUpItem, staggerContainer } from '../lib/motion'
import { ContactForm } from './ContactForm'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

const contactItems = [
  { label: 'Email',    value: profile.email, href: `mailto:${profile.email}`,        icon: <Mail    size={18} />, color: '#4f46e5', bg: '#eef2ff', desc: 'Best way to reach me' },
  { label: 'Phone',   value: profile.phone,  href: `tel:${profile.phone.replace(/\s/g,'')}`, icon: <Phone   size={18} />, color: '#0d9488', bg: '#f0fdfa', desc: 'Mon–Sat, 9am–6pm IST' },
  { label: 'Location', value: profile.location, href: undefined,                     icon: <MapPin  size={18} />, color: '#059669', bg: '#ecfdf5', desc: 'Open to remote work' },
]

export function Contact() {
  return (
    <Section id="contact" aria-label="Contact section">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={staggerContainer()}>
        <SectionHeading
          label="Contact"
          title="Let's Work Together"
          description="Open to SEO roles, consulting, and freelance audits. I'll respond within 24 hours."
        />

        <div style={{
          marginTop: '2.5rem',
          display: 'grid',
          gap: '1.5rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          alignItems: 'start',
        }}>
          {/* Contact info column */}
          <motion.div variants={staggerContainer(0.05, 0.09)} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {contactItems.map((item) => (
              <motion.div key={item.label} variants={fadeUpItem} className="card" style={{ padding: '1.125rem 1.25rem', background: '#fff' }} whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 400 }}>
                {item.href ? (
                  <a href={item.href} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 10, background: item.bg, border: `1px solid ${item.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, flexShrink: 0 }}>
                      {item.icon}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: '0.6875rem', color: 'var(--c-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.label}</p>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--c-text-primary)', marginTop: 2, wordBreak: 'break-word' }}>{item.value}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)', marginTop: 2 }}>{item.desc}</p>
                    </div>
                  </a>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                    <span style={{ width: 42, height: 42, borderRadius: 10, background: item.bg, border: `1px solid ${item.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, flexShrink: 0 }}>
                      {item.icon}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: '0.6875rem', color: 'var(--c-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.label}</p>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--c-text-primary)', marginTop: 2 }}>{item.value}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)', marginTop: 2 }}>{item.desc}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            <motion.div variants={fadeUpItem} className="card" style={{ padding: '1.25rem', background: 'var(--c-indigo-pale)', border: '1px solid rgba(79,70,229,0.15)', textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.375rem', color: '#4f46e5' }}>
                <Zap size={22} />
              </div>
              <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--c-text-primary)' }}>Quick Responses</p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--c-text-secondary)', marginTop: '0.25rem' }}>Typically replies within 24 hours</p>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeUpItem}><ContactForm /></motion.div>
        </div>

        {/* Footer */}
        <motion.div variants={fadeUpItem} style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--c-border)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--c-text-muted)' }}>
            © {new Date().getFullYear()} <span style={{ color: 'var(--c-text-secondary)', fontWeight: 600 }}>{profile.name}</span> · Mohali, Punjab, India
          </p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--c-text-muted)' }}>SEO Analyst · Open to hire</p>
        </motion.div>
      </motion.div>
    </Section>
  )
}

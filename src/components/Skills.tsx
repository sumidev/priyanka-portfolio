import { motion } from 'framer-motion'
import { BarChart2, Globe, Search, Settings, Wrench } from 'lucide-react'
import { skills } from '../data/portfolio'
import { fadeUpItem, staggerContainer } from '../lib/motion'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

const categories = [
  {
    title: 'On-Page & Content',
    icon: <Search    size={17} />,
    color: '#4f46e5', bg: '#eef2ff',
    items: ['On-Page SEO', 'Content Optimization', 'SERP Analysis', 'Keyword Research & Analysis'],
  },
  {
    title: 'Technical SEO',
    icon: <Settings  size={17} />,
    color: '#0d9488', bg: '#f0fdfa',
    items: ['Technical SEO', 'Website SEO Audits', 'Website Optimization', 'UI/UX Improvement Support'],
  },
  {
    title: 'Off-Page & Local',
    icon: <Globe     size={17} />,
    color: '#059669', bg: '#ecfdf5',
    items: ['Off-Page SEO', 'Local SEO', 'Google My Business (GMB) Handling', 'Link Building', 'Competitor Analysis'],
  },
  {
    title: 'Analytics & Tools',
    icon: <BarChart2 size={17} />,
    color: '#d97706', bg: '#fffbeb',
    items: ['Google Analytics', 'Google Search Console', 'Ahrefs', 'SEMrush', 'Moz', 'Screaming Frog', 'SEO Reporting & Performance Tracking'],
  },
]

export function Skills() {
  return (
    <Section id="skills" aria-label="Skills" style={{ background: 'var(--c-bg-soft)' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={staggerContainer()}>
        <SectionHeading
          label="Expertise"
          title="Skills & Capabilities"
          description="End-to-end SEO expertise spanning technical optimization, content strategy, local search, and analytics."
        />

        <motion.div
          variants={staggerContainer(0.1, 0.09)}
          style={{
            marginTop: '2.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '1rem',
          }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={fadeUpItem}
              className="card"
              style={{ padding: '1.375rem 1.375rem', background: '#fff', overflow: 'hidden' }}
              whileHover={{ y: -5, boxShadow: '0 12px 30px rgba(15,23,42,0.1)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Top color bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: cat.color, borderRadius: '14px 14px 0 0' }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
                <span style={{ width: 36, height: 36, borderRadius: 9, background: cat.bg, border: `1px solid ${cat.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: cat.color, flexShrink: 0 }}>
                  {cat.icon}
                </span>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--c-text-primary)', lineHeight: 1.3 }}>
                  {cat.title}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {cat.items.map((skill) => (
                  <motion.span
                    key={skill}
                    className="skill-pill"
                    style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem' }}
                    whileHover={{ scale: 1.04 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* All skills pill cloud */}
        <motion.div variants={fadeUpItem} style={{ marginTop: '2rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--c-text-muted)', marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Wrench size={13} /> All Skills ({skills.length})
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                className="skill-pill"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.025 }}
                whileHover={{ y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  )
}

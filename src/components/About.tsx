import { motion } from 'framer-motion'
import { BookOpen, MapPin, Target, TrendingUp, Building2, Globe, Zap } from 'lucide-react'
import { languages, profile, strengths } from '../data/portfolio'
import { fadeUpItem, staggerContainer } from '../lib/motion'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

const infoCards = [
  { label: 'Location',       value: profile.location,           icon: <MapPin     size={18} />, color: '#4f46e5', bg: '#eef2ff' },
  { label: 'Experience',     value: '3+ Years in SEO',          icon: <TrendingUp size={18} />, color: '#0d9488', bg: '#f0fdfa' },
  { label: 'Specialization', value: 'Technical & On-Page SEO',  icon: <Target     size={18} />, color: '#059669', bg: '#ecfdf5' },
  { label: 'Currently At',   value: 'Ingenious Netsoft',        icon: <Building2  size={18} />, color: '#d97706', bg: '#fffbeb' },
]

export function About() {
  return (
    <Section id="about" aria-label="About">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={staggerContainer()}>
        <SectionHeading
          label="About Me"
          title="Driven by results, powered by data"
          description="I build SEO strategies that don't just rank — they deliver measurable business growth."
        />

        {/* Summary */}
        <motion.div
          variants={fadeUpItem}
          className="card"
          style={{ marginTop: '2rem', padding: '1.625rem 1.875rem', position: 'relative', overflow: 'hidden', background: '#fff' }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #4f46e5, #0d9488, #059669)', borderRadius: '14px 14px 0 0' }} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ flexShrink: 0, marginTop: 3, width: 36, height: 36, borderRadius: 9, background: '#eef2ff', border: '1px solid rgba(79,70,229,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
              <BookOpen size={17} />
            </div>
            <p style={{ fontSize: '0.9375rem', lineHeight: 1.85, color: 'var(--c-text-secondary)' }}>
              {profile.summary}
            </p>
          </div>
        </motion.div>

        {/* Info cards — auto-fit grid, no overflow */}
        <motion.div
          variants={staggerContainer(0.05, 0.07)}
          style={{
            marginTop: '1rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
            gap: '0.875rem',
          }}
        >
          {infoCards.map((card) => (
            <motion.div
              key={card.label}
              variants={fadeUpItem}
              className="card"
              style={{ padding: '1rem 1.125rem', display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#fff' }}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <span style={{ width: 38, height: 38, borderRadius: 9, background: card.bg, border: `1px solid ${card.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color, flexShrink: 0 }}>
                {card.icon}
              </span>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: '0.6875rem', color: 'var(--c-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{card.label}</p>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--c-text-primary)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{card.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Languages + Strengths */}
        <motion.div
          variants={staggerContainer(0.05, 0.08)}
          style={{
            marginTop: '1rem',
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          }}
        >
          {[
            { title: 'Languages',      color: '#4f46e5', bg: '#eef2ff', icon: <Globe size={15} />, items: [...languages] },
            { title: 'Core Strengths', color: '#0d9488', bg: '#f0fdfa', icon: <Zap   size={15} />, items: [...strengths] },
          ].map((group) => (
            <motion.div key={group.title} variants={fadeUpItem} className="card" style={{ padding: '1.375rem 1.5rem', background: '#fff' }}>
              <h3 style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: group.color, marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <span style={{ width: 26, height: 26, borderRadius: 7, background: group.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: group.color }}>
                  {group.icon}
                </span>
                {group.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {group.items.map((item) => (
                  <motion.span key={item} className="skill-pill" style={{ fontSize: '0.8125rem' }} whileHover={{ scale: 1.04 }}>
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  )
}

import { motion } from 'framer-motion'
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react'
import { certification, education } from '../data/portfolio'
import { fadeUpItem, staggerContainer } from '../lib/motion'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

export function Education() {
  return (
    <Section id="education" aria-label="Education" style={{ background: 'var(--c-bg-soft)' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={staggerContainer()}>
        <SectionHeading
          label="Background"
          title="Education & Certification"
          description="Academic foundation and professional certification behind my SEO expertise."
        />

        <div style={{
          marginTop: '2.25rem',
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
        }}>
          {education.map((item, i) => (
            <motion.div
              key={`${item.institution}-${item.period}`}
              variants={fadeUpItem}
              className="card"
              style={{ padding: '1.375rem 1.375rem', background: '#fff', position: 'relative', overflow: 'hidden' }}
              whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(15,23,42,0.09)' }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #4f46e5, #0d9488)', borderRadius: '14px 14px 0 0' }} />

              {/* Number badge */}
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', width: 26, height: 26, borderRadius: 7, background: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#4f46e5', fontFamily: 'Playfair Display, serif' }}>
                {i + 1}
              </div>

              <div style={{ width: 36, height: 36, borderRadius: 9, background: '#eef2ff', border: '1px solid rgba(79,70,229,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem', color: '#4f46e5', flexShrink: 0 }}>
                <GraduationCap size={17} />
              </div>

              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--c-text-primary)', paddingRight: '2rem', lineHeight: 1.4 }}>
                {item.institution}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--c-text-secondary)', marginTop: '0.25rem' }}>
                <BookOpen size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                {item.degree}
              </p>
              <span className="status-pill status-pill-info" style={{ marginTop: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Calendar size={10} /> {item.period}
              </span>
            </motion.div>
          ))}

          {/* Certification */}
          <motion.div
            variants={fadeUpItem}
            className="card"
            style={{ padding: '1.375rem 1.375rem', background: '#fff', position: 'relative', overflow: 'hidden', borderColor: '#a7f3d0' }}
            whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(5,150,105,0.1)' }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #059669, #0d9488)', borderRadius: '14px 14px 0 0' }} />

            <div style={{ width: 36, height: 36, borderRadius: 9, background: '#ecfdf5', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem', color: '#059669' }}>
              <Award size={17} />
            </div>

            <span className="status-pill status-pill-success" style={{ marginBottom: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              ✓ Certified
            </span>

            <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--c-text-primary)' }}>
              {certification.title}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--c-text-secondary)', marginTop: '0.25rem' }}>
              {certification.issuer}
            </p>
            <span className="status-pill status-pill-info" style={{ marginTop: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={10} /> {certification.year}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  )
}

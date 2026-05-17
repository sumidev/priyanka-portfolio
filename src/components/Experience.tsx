import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2, Clock } from 'lucide-react'
import { experience } from '../data/portfolio'
import { fadeUpItem, staggerContainer } from '../lib/motion'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'

export function Experience() {
  return (
    <Section id="experience" aria-label="Work Experience">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={staggerContainer()}>
        <SectionHeading
          label="Career"
          title="Work Experience"
          description="4 years of progressive SEO roles — from execution to full strategy ownership."
        />

        <ol
          style={{
            marginTop: '2.5rem',
            paddingLeft: '2rem',
            listStyle: 'none',
            position: 'relative',
          }}
        >
          {/* Vertical line */}
          <div style={{ position: 'absolute', left: 10, top: 22, bottom: 22, width: 2, background: 'linear-gradient(180deg, #4f46e5 0%, rgba(79,70,229,0.06) 100%)', borderRadius: 2 }} />

          {experience.map((job, i) => {
            const isCurrent = 'current' in job && job.current
            return (
              <motion.li
                key={`${job.company}-${job.period}`}
                variants={fadeUpItem}
                style={{ marginBottom: i < experience.length - 1 ? '1.625rem' : 0, position: 'relative' }}
              >
                {/* Dot */}
                <div style={{
                  position: 'absolute', left: -30, top: 17,
                  width: 22, height: 22, borderRadius: '50%',
                  border: `2px solid ${isCurrent ? '#0d9488' : '#4f46e5'}`,
                  background: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: isCurrent ? '0 0 0 4px rgba(13,148,136,0.12)' : '0 0 0 4px rgba(79,70,229,0.1)',
                  zIndex: 1,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: isCurrent ? '#0d9488' : '#4f46e5' }} />
                </div>

                <motion.div
                  className="card"
                  style={{ padding: '1.375rem 1.5rem', background: '#fff', position: 'relative', overflow: 'hidden' }}
                  whileHover={{ y: -3, boxShadow: '0 10px 28px rgba(15,23,42,0.09)' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Left accent */}
                  <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 3, background: isCurrent ? 'linear-gradient(180deg,#0d9488,rgba(13,148,136,0.1))' : 'linear-gradient(180deg,#4f46e5,rgba(79,70,229,0.1))', borderRadius: '14px 0 0 14px' }} />

                  {/* Header */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span style={{ color: isCurrent ? '#0d9488' : '#4f46e5', flexShrink: 0 }}>
                          <Briefcase size={15} />
                        </span>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--c-text-primary)' }}>{job.company}</h3>
                        {isCurrent && (
                          <span className="status-pill status-pill-success" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <CheckCircle2 size={10} /> Current
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: '0.875rem', fontWeight: 600, marginTop: '0.2rem', color: 'var(--c-indigo)' }}>
                        {job.role}
                      </p>
                    </div>
                    <span className="status-pill status-pill-info" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap', flexShrink: 0 }}>
                      <Clock size={10} /> {job.period}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <ul style={{ marginTop: '1rem', paddingTop: '0.875rem', borderTop: '1px solid var(--c-border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {job.responsibilities.map((item, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.04 }}
                        style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--c-text-secondary)', lineHeight: 1.65 }}
                      >
                        <span style={{ marginTop: '0.4rem', width: 5, height: 5, borderRadius: '50%', background: isCurrent ? '#0d9488' : '#4f46e5', flexShrink: 0, opacity: 0.65 }} />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.li>
            )
          })}
        </ol>
      </motion.div>
    </Section>
  )
}

import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart2,
  Building2,
  Mail,
  Search,
  Star,
  TrendingUp,
} from 'lucide-react'
import { profile, skills } from '../data/portfolio'
import { fadeUpItem, staggerContainer } from '../lib/motion'
import { HeroVisual } from './HeroVisual'

const stats = [
  { value: '3+',           label: 'Years Exp.',   icon: <TrendingUp size={16} /> },
  { value: '4',            label: 'Companies',    icon: <Building2  size={16} /> },
  { value: `${skills.length}+`, label: 'Skills',  icon: <Star       size={16} /> },
  { value: '100+',         label: 'Projects',     icon: <BarChart2  size={16} /> },
]

const tools = [
  { name: 'Ahrefs',        icon: <Search   size={12} /> },
  { name: 'SEMrush',       icon: <BarChart2 size={12} /> },
  { name: 'GSC',           icon: <TrendingUp size={12} /> },
  { name: 'GA4',           icon: <BarChart2 size={12} /> },
  { name: 'Screaming Frog',icon: <Search   size={12} /> },
  { name: 'Moz',           icon: <Star     size={12} /> },
]

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{ paddingTop: '5.5rem', paddingBottom: '4rem', position: 'relative' }}
    >
      <div className="container-main">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            alignItems: 'center',
            gap: '3rem',
          }}
        >
          {/* ── LEFT ── */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.05, 0.09)}
            style={{ minWidth: 0 }}
          >
            {/* Available badge */}
            <motion.div variants={fadeUpItem}>
              <span className="badge-available">
                <span className="dot-pulse" />
                Available for new opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={fadeUpItem} style={{ marginTop: '1.25rem' }}>
              <span className="hero-name">Priyanka Choudhary</span>
            </motion.h1>

            {/* Role */}
            <motion.p
              variants={fadeUpItem}
              style={{
                marginTop: '0.5rem',
                fontSize: 'clamp(0.9375rem, 2.2vw, 1.125rem)',
                fontWeight: 500,
                color: 'var(--c-text-secondary)',
                lineHeight: 1.5,
              }}
            >
              SEO Analyst &amp;{' '}
              <span style={{ color: 'var(--c-indigo)', fontWeight: 600 }}>
                Digital Growth Specialist
              </span>
            </motion.p>

            {/* Subtitle */}
            <motion.p
              variants={fadeUpItem}
              style={{
                marginTop: '1rem',
                fontSize: '0.9375rem',
                color: 'var(--c-text-secondary)',
                lineHeight: 1.8,
                maxWidth: 480,
              }}
            >
              {profile.subtitle}
            </motion.p>

            {/* Tool badges — wrapping flex */}
            <motion.div
              variants={fadeUpItem}
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.375rem',
              }}
            >
              {tools.map((tool) => (
                <motion.span
                  key={tool.name}
                  className="badge-label"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  whileHover={{ scale: 1.04, y: -1 }}
                >
                  {tool.icon}
                  {tool.name}
                </motion.span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeUpItem}
              style={{
                marginTop: '1.75rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                alignItems: 'center',
              }}
            >
              <motion.a
                href="#experience"
                className="btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                View My Work
                <ArrowRight size={15} />
              </motion.a>
              <motion.a
                href="#contact"
                className="btn-outline"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Mail size={14} />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Stats — 2-col on mobile, 4-col on desktop */}
            <motion.div
              variants={fadeUpItem}
              style={{
                marginTop: '2.25rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid var(--c-border)',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem',
              }}
              className="sm:grid-cols-4"
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--c-indigo)', opacity: 0.7 }}>
                    {s.icon}
                  </div>
                  <div className="stat-number" style={{ fontSize: '1.625rem' }}>{s.value}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)', fontWeight: 500 }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: SEO Dashboard ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              width: '100%',
              minWidth: 0,
            }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

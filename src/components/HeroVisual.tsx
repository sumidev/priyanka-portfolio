import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUp, BarChart2, Globe, Link, Search, TrendingUp } from 'lucide-react'
import { useRef } from 'react'

const metrics = [
  { label: 'Organic Traffic',  value: '+127%', up: true,  color: '#059669', icon: <TrendingUp size={12} /> },
  { label: 'Keywords Ranked',  value: '450+',  up: false, color: '#4f46e5', icon: <Search     size={12} /> },
  { label: 'Avg. CTR',         value: '8.4%',  up: true,  color: '#0d9488', icon: <BarChart2  size={12} /> },
  { label: 'Domain Authority', value: '52 DA', up: false, color: '#d97706', icon: <Globe      size={12} /> },
]

const bars = [22, 38, 30, 55, 42, 68, 58, 82, 74, 92]

export function HeroVisual() {
  const cardRef = useRef<HTMLDivElement>(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 100, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 100, damping: 20 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    rotateY.set(((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 7)
    rotateX.set(-((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 7)
  }

  function handleMouseLeave() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: 'preserve-3d',
        perspective: 900,
        width: '100%',
        maxWidth: 360,
      }}
    >
      {/* Card */}
      <div
        className="hero-card"
        style={{ padding: '1.375rem', overflow: 'hidden', position: 'relative' }}
      >
        {/* Top stripe */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #4f46e5, #0d9488)', borderRadius: '18px 18px 0 0' }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.125rem' }}>
          <div>
            <p style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--c-text-muted)' }}>
              SEO Dashboard
            </p>
            <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--c-text-primary)', marginTop: 2 }}>
              Performance Overview
            </p>
          </div>
          <span className="status-pill status-pill-success" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block', flexShrink: 0 }} />
            Live
          </span>
        </div>

        {/* Metrics 2x2 grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="card-soft"
              style={{ padding: '0.625rem 0.75rem' }}
              whileHover={{ scale: 1.02 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: m.color, marginBottom: 4 }}>
                {m.icon}
                <span style={{ fontSize: '0.625rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--c-text-muted)' }}>
                  {m.label}
                </span>
              </div>
              <p style={{ fontSize: '1rem', fontWeight: 700, color: m.color, display: 'flex', alignItems: 'center', gap: 2 }}>
                {m.up && <ArrowUp size={11} />}
                {m.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="card-soft" style={{ padding: '0.75rem', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--c-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <TrendingUp size={11} /> Organic Growth
            </span>
            <span style={{ fontSize: '0.6875rem', color: '#059669', fontWeight: 700 }}>+127% ↑</span>
          </div>

          {/* Bars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 44 }}>
            {bars.map((h, i) => (
              <motion.div
                key={i}
                style={{
                  flex: 1,
                  borderRadius: 3,
                  background: i === bars.length - 1 ? '#4f46e5' : 'rgba(79,70,229,0.14)',
                  minWidth: 0,
                }}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.65 + i * 0.05, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              />
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((m) => (
              <span key={m} style={{ fontSize: '0.5rem', color: 'var(--c-text-muted)' }}>{m}</span>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          {[
            { label: 'Page 1 Rankings', value: '82', icon: <Search size={11} /> },
            { label: 'Backlinks',        value: '2.4k', icon: <Link size={11} /> },
          ].map((item) => (
            <div key={item.label} className="card-soft" style={{ padding: '0.5rem 0.75rem', textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, color: 'var(--c-indigo)', marginBottom: 2 }}>
                {item.icon}
              </div>
              <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--c-indigo)', fontFamily: 'Playfair Display, serif' }}>
                {item.value}
              </p>
              <p style={{ fontSize: '0.5625rem', color: 'var(--c-text-muted)', marginTop: 1, fontWeight: 500, lineHeight: 1.3 }}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

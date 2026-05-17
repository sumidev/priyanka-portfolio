import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/* ══════════════════════════════════════════════════
   Canvas — soft particle web (now truly visible)
══════════════════════════════════════════════════ */
function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let W = 0, H = 0

    type P = { x: number; y: number; vx: number; vy: number; r: number }
    const pts: P[] = []
    const N = 80 // Increased particles
    const DIST = 150 // Increased connection distance

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    const mkPt = (): P => ({ 
      x: Math.random() * W, 
      y: Math.random() * H, 
      vx: (Math.random() - .5) * .4, 
      vy: (Math.random() - .5) * .4, 
      r: Math.random() * 2 + 0.5 
    })

    resize()
    for (let i = 0; i < N; i++) pts.push(mkPt())
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
      })

      // connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d  = Math.hypot(dx, dy)
          if (d < DIST) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(79,70,229,${(1 - d / DIST) * 0.15})` // Made lines slightly more visible
            ctx.lineWidth = 1
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
          }
        }
      }

      // dots
      pts.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(79,70,229,0.25)' // Made dots slightly more visible
        ctx.fill()
      })

      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} aria-hidden />
}

/* ══════════════════════════════════════════════════
   Floating SEO keyword tags
══════════════════════════════════════════════════ */
type KwPos = { x: string; y: string; delay: number; dur: number; amplitude: number }

const keywords: { text: string; pos: KwPos }[] = [
  { text: 'On-Page SEO',     pos: { x: '3%',  y: '18%', delay: 0,   dur: 10, amplitude: 10 } },
  { text: 'Technical SEO',   pos: { x: '80%', y: '8%',  delay: 1.5, dur: 12, amplitude: 12 } },
  { text: 'Ahrefs',          pos: { x: '88%', y: '35%', delay: 0.7, dur: 9,  amplitude: 8  } },
  { text: 'SEMrush',         pos: { x: '5%',  y: '55%', delay: 2,   dur: 11, amplitude: 14 } },
  { text: 'Link Building',   pos: { x: '75%', y: '68%', delay: 0.3, dur: 13, amplitude: 10 } },
  { text: 'Keyword Research',pos: { x: '40%', y: '12%', delay: 1,   dur: 10, amplitude: 8  } },
  { text: 'Local SEO',       pos: { x: '15%', y: '82%', delay: 2.5, dur: 14, amplitude: 12 } },
  { text: 'Core Web Vitals', pos: { x: '60%', y: '88%', delay: 0.5, dur: 11, amplitude: 9  } },
  { text: 'SERP Analysis',   pos: { x: '90%', y: '80%', delay: 3,   dur: 10, amplitude: 11 } },
  { text: 'GMB',             pos: { x: '30%', y: '92%', delay: 1.8, dur: 9,  amplitude: 7  } },
  { text: 'Google Analytics',pos: { x: '3%',  y: '36%', delay: 1.2, dur: 12, amplitude: 10 } },
]

/* ══════════════════════════════════════════════════
   Soft blobs
══════════════════════════════════════════════════ */
const blobs = [
  { x: '-5%', y: '-5%',  w: 800, h: 800, color: '238,242,255', dur: 26, delay: 0  },
  { x: '75%', y: '50%',  w: 650, h: 650, color: '204,251,241', dur: 20, delay: 4  },
  { x: '30%', y: '90%',  w: 500, h: 500, color: '238,242,255', dur: 32, delay: 9  },
]

export function AnimatedBackground() {
  return (
    <div
      style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: -1, 
        overflow: 'hidden', 
        background: '#ffffff',
        pointerEvents: 'none'
      }}
      aria-hidden
    >
      {/* Background base */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #ffffff, #f8fafc)' }} />

      {/* Blobs */}
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: b.x, top: b.y,
            width: b.w, height: b.h,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${b.color},1) 0%, transparent 65%)`,
            transform: 'translate(-50%,-50%)',
            pointerEvents: 'none',
          }}
          animate={{ x: [0, 50, -30, 0], y: [0, -40, 25, 0] }}
          transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Dot grid */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(rgba(79,70,229,0.06) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Floating keyword chips - Made more visible */}
      {keywords.map(({ text, pos }) => (
        <motion.div
          key={text}
          style={{
            position: 'absolute',
            left: pos.x,
            top: pos.y,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '0.4rem 0.875rem',
            borderRadius: 100,
            background: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(79,70,229,0.2)',
            boxShadow: '0 4px 15px rgba(79,70,229,0.08)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: 'rgba(79,70,229,0.8)',
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 1,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.6, 1, 0.6],
            y: [0, -pos.amplitude, 0],
          }}
          transition={{
            duration: pos.dur,
            delay: pos.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span
            style={{
              width: 6, height: 6,
              borderRadius: '50%',
              background: 'rgba(79,70,229,0.5)',
              flexShrink: 0,
            }}
          />
          {text}
        </motion.div>
      ))}
    </div>
  )
}

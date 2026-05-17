import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  Briefcase,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Star,
  User,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/portfolio'
import { Logo } from './ui/Logo'

const iconMap: Record<string, React.ReactNode> = {
  Home:       <Home size={14} />,
  About:      <User size={14} />,
  Skills:     <Star size={14} />,
  Experience: <Briefcase size={14} />,
  Education:  <GraduationCap size={14} />,
  Contact:    <Mail size={14} />,
}

export function Navbar() {
  const [scrolled, setScrolled]       = useState(false)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [activeSection, setActive]    = useState('hero')
  const { scrollYProgress }           = useScroll()
  const progressWidth                 = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  /* scroll shadow */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  /* active section spy */
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''))
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  /* lock body when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
      }}
    >
      {/* Scroll progress bar */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 2,
          width: progressWidth,
          background: 'linear-gradient(90deg, #4f46e5, #0d9488)',
          transformOrigin: 'left',
          zIndex: 1,
        }}
      />

      {/* Nav bar */}
      <motion.div
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(18px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'none',
          borderBottom: scrolled ? '1px solid #e2e8f0' : '1px solid transparent',
          transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
        }}
      >
        <div
          className="container-main"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.75rem',
            paddingBottom: '0.75rem',
          }}
        >
          {/* Logo */}
          <motion.a
            href="#hero"
            style={{ textDecoration: 'none', flexShrink: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Logo />
          </motion.a>

          {/* ── Desktop nav links ── */}
          <nav
            aria-label="Main navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
            className="hidden md:flex"
          >
            {navLinks.map((link) => {
              const id       = link.href.replace('#', '')
              const isActive = activeSection === id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--c-indigo)' : 'var(--c-text-secondary)',
                    textDecoration: 'none',
                    padding: '0.4rem 0.75rem',
                    borderRadius: 8,
                    background: isActive ? 'var(--c-indigo-pale)' : 'transparent',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      ;(e.currentTarget as HTMLElement).style.background = '#f1f5f9'
                      ;(e.currentTarget as HTMLElement).style.color = 'var(--c-text-primary)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      ;(e.currentTarget as HTMLElement).style.background = 'transparent'
                      ;(e.currentTarget as HTMLElement).style.color = 'var(--c-text-secondary)'
                    }
                  }}
                >
                  <span style={{ opacity: 0.7 }}>{iconMap[link.label]}</span>
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: '0.75rem' }}>
            <motion.a
              href="#contact"
              className="btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', paddingTop: '0.55rem', paddingBottom: '0.55rem' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Zap size={14} />
              Hire Me
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 38,
              height: 38,
              border: '1px solid var(--c-border)',
              borderRadius: 9,
              background: '#fff',
              cursor: 'pointer',
              color: 'var(--c-text-secondary)',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={18} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.98)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderBottom: '1px solid var(--c-border)',
            }}
          >
            <ul
              className="container-main"
              style={{ listStyle: 'none', paddingTop: '0.5rem', paddingBottom: '1rem', display: 'flex', flexDirection: 'column', gap: 4 }}
            >
              {navLinks.map((link, i) => {
                const id       = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.65rem 0.875rem',
                        borderRadius: 9,
                        fontSize: '0.9375rem',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? 'var(--c-indigo)' : 'var(--c-text-secondary)',
                        textDecoration: 'none',
                        background: isActive ? 'var(--c-indigo-pale)' : 'transparent',
                      }}
                    >
                      {iconMap[link.label]}
                      {link.label}
                    </a>
                  </motion.li>
                )
              })}
              <li style={{ paddingTop: '0.375rem' }}>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem', borderRadius: 10 }}
                >
                  <Zap size={14} />
                  Hire Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

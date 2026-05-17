import { motion } from 'framer-motion'

type FloatingOrbsProps = {
  variant?: 'default' | 'hero' | 'subtle'
}

export function FloatingOrbs({ variant = 'default' }: FloatingOrbsProps) {
  if (variant === 'hero') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {/* Large violet orb */}
        <motion.div
          className="absolute -top-60 -right-60 h-[700px] w-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(var(--rgb-violet),0.18) 0%, rgba(var(--rgb-violet),0.05) 50%, transparent 70%)',
          }}
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Cyan orb */}
        <motion.div
          className="absolute top-1/2 -left-40 h-[500px] w-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(var(--rgb-cyan),0.12) 0%, rgba(var(--rgb-cyan),0.04) 50%, transparent 70%)',
          }}
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        {/* Pink accent */}
        <motion.div
          className="absolute bottom-0 right-1/3 h-80 w-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(var(--rgb-pink),0.1) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    )
  }

  if (variant === 'subtle') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute -top-20 right-0 h-96 w-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(var(--rgb-violet),0.08) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 left-0 h-72 w-72 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(var(--rgb-cyan),0.07) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(var(--rgb-violet),0.12) 0%, transparent 70%)',
        }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -left-32 h-80 w-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(var(--rgb-cyan),0.1) 0%, transparent 70%)',
        }}
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
    </div>
  )
}

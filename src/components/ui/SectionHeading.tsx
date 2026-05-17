import { motion } from 'framer-motion'
import { fadeUpItem } from '../../lib/motion'

type SectionHeadingProps = {
  label: string
  title: string
  description?: string
  centered?: boolean
}

export function SectionHeading({ label, title, description, centered = false }: SectionHeadingProps) {
  return (
    <div style={{ textAlign: centered ? 'center' : 'left' }}>
      <motion.p
        variants={fadeUpItem}
        className="section-label"
        style={{ justifyContent: centered ? 'center' : 'flex-start' }}
      >
        {label}
      </motion.p>
      <motion.h2 variants={fadeUpItem} className="section-title" style={{ marginTop: '0.5rem' }}>
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUpItem}
          style={{
            marginTop: '0.625rem',
            maxWidth: 560,
            margin: centered ? '0.625rem auto 0' : '0.625rem 0 0',
            fontSize: '0.9875rem',
            color: 'var(--c-text-secondary)',
            lineHeight: 1.75,
          }}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}

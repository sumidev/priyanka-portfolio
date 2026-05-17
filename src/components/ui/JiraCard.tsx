import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUpItem } from '../../lib/motion'

type JiraCardProps = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function JiraCard({ children, className = '', hover = true }: JiraCardProps) {
  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={hover ? { y: -2, boxShadow: '0 8px 24px rgba(9, 30, 66, 0.08)' } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`jira-card rounded-lg p-5 sm:p-6 ${className}`}
    >
      {children}
    </motion.div>
  )
}

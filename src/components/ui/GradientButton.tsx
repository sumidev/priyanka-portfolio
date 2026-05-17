import type { ReactNode } from 'react'

type GradientButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
}

export function GradientButton({
  href,
  children,
  variant = 'primary',
}: GradientButtonProps) {
  if (variant === 'outline') {
    return (
      <a
        href={href}
        className="inline-flex items-center justify-center rounded-lg border border-[rgba(var(--rgb-white),0.12)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-violet)] hover:text-[var(--color-violet)]"
      >
        {children}
      </a>
    )
  }

  return (
    <a href={href} className="btn-neon inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white">
      {children}
    </a>
  )
}

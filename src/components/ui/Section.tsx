import type { CSSProperties, ReactNode } from 'react'

type SectionProps = {
  id?: string
  children: ReactNode
  className?: string
  style?: CSSProperties
  'aria-label'?: string
}

export function Section({ id, children, className = '', style, 'aria-label': ariaLabel }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`section-pad ${className}`}
      style={style}
    >
      <div className="container-main">{children}</div>
    </section>
  )
}

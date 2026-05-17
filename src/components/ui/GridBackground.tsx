export function GridBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      aria-hidden
      style={{
        backgroundImage: `
          linear-gradient(rgba(var(--rgb-white),0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(var(--rgb-white),0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 100%)',
      }}
    />
  )
}

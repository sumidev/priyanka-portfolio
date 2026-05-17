export function Logo({ showText = true }: { showText?: boolean }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}>
      {/* Icon badge */}
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 34,
          height: 34,
          borderRadius: 9,
          background: 'var(--c-indigo)',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontWeight: 700,
            fontSize: 13,
            color: '#fff',
            letterSpacing: '-0.01em',
          }}
        >
          PC
        </span>
      </span>

      {showText && (
        <span
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontWeight: 700,
            fontSize: '1.0625rem',
            color: 'var(--c-text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          Priyanka
          <span style={{ color: 'var(--c-indigo)' }}>.</span>
        </span>
      )}
    </span>
  )
}

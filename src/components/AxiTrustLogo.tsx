/**
 * AxiTrustLogo — renders the axiTrust brand mark using HTML/CSS.
 * Matches the uploaded logo exactly:
 *  - Three rounded diamonds (coral, periwinkle, mint) stacked left-to-right
 *  - "axi" in dark navy, "T" in mint, "rust" in dark navy
 *  - Clean Inter/sans-serif font
 */

interface AxiTrustLogoProps {
  /** Height of the full logo in px. Width scales proportionally. Default 36 */
  height?: number
  /** 'color' = full colour on light bg | 'white' = fully white for dark bg */
  variant?: 'color' | 'white'
  /** Show only the icon (3 diamonds), no wordmark */
  iconOnly?: boolean
  className?: string
}

export function AxiTrustLogo({
  height = 36,
  variant = 'color',
  iconOnly = false,
  className = '',
}: AxiTrustLogoProps) {
  const isWhite = variant === 'white'

  // Diamond size proportional to height
  const d = Math.round(height * 0.62)
  const gap = Math.round(d * 0.18)

  const coral = isWhite ? 'white' : '#FF6B6B'
  const periwinkle = isWhite ? 'white' : '#6C8EBF'
  const mint = isWhite ? 'white' : '#2EC4B6'
  const navy = isWhite ? 'white' : '#0D2137'
  const mintT = isWhite ? 'white' : '#2EC4B6'

  // Icon: 3 rounded diamonds, each rotated 45deg, offset to create layered chevron
  const iconWidth = d + gap * 2 + 4
  const iconHeight = height
  const cx = d / 2 + 2
  const cy = height / 2
  const r = Math.round(d * 0.22)  // border-radius of the squares

  const fontSize = Math.round(height * 0.72)

  if (iconOnly) {
    return (
      <svg
        width={iconWidth}
        height={iconHeight}
        viewBox={`0 0 ${iconWidth} ${iconHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="axiTrust icon"
      >
        {/* Mint (back-right) */}
        <rect
          x={cx + gap * 2 - d / 2}
          y={cy - d / 2}
          width={d}
          height={d}
          rx={r}
          fill={mint}
          transform={`rotate(45 ${cx + gap * 2} ${cy})`}
        />
        {/* Periwinkle (middle) */}
        <rect
          x={cx + gap - d / 2}
          y={cy - d / 2}
          width={d}
          height={d}
          rx={r}
          fill={periwinkle}
          transform={`rotate(45 ${cx + gap} ${cy})`}
        />
        {/* Coral (front) */}
        <rect
          x={cx - d / 2}
          y={cy - d / 2}
          width={d}
          height={d}
          rx={r}
          fill={coral}
          transform={`rotate(45 ${cx} ${cy})`}
        />
      </svg>
    )
  }

  return (
    <div
      className={`flex items-center select-none ${className}`}
      style={{ height }}
      aria-label="axiTrust"
    >
      {/* Icon */}
      <svg
        width={iconWidth}
        height={iconHeight}
        viewBox={`0 0 ${iconWidth} ${iconHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <rect
          x={cx + gap * 2 - d / 2}
          y={cy - d / 2}
          width={d}
          height={d}
          rx={r}
          fill={mint}
          transform={`rotate(45 ${cx + gap * 2} ${cy})`}
        />
        <rect
          x={cx + gap - d / 2}
          y={cy - d / 2}
          width={d}
          height={d}
          rx={r}
          fill={periwinkle}
          transform={`rotate(45 ${cx + gap} ${cy})`}
        />
        <rect
          x={cx - d / 2}
          y={cy - d / 2}
          width={d}
          height={d}
          rx={r}
          fill={coral}
          transform={`rotate(45 ${cx} ${cy})`}
        />
      </svg>

      {/* Wordmark */}
      <span
        style={{
          fontSize,
          lineHeight: 1,
          fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          fontWeight: 700,
          letterSpacing: '-0.03em',
          marginLeft: Math.round(height * 0.18),
        }}
      >
        <span style={{ color: navy }}>axi</span>
        <span style={{ color: mintT }}>T</span>
        <span style={{ color: navy }}>rust</span>
      </span>
    </div>
  )
}

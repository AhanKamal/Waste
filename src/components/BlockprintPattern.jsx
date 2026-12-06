import { useId } from 'react'

const patterns = {
  diamond: (
    <>
      <path d="M16 0 32 16 16 32 0 16 16 0Zm0 0v32M0 16h32" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </>
  ),
  lattice: (
    <>
      <path d="M0 0 32 32M32 0 0 32M16 0v32M0 16h32" />
      <path d="M16 7 25 16 16 25 7 16 16 7Z" />
    </>
  ),
  rosette: (
    <>
      <path d="M16 2 20 12 30 16 20 20 16 30 12 20 2 16 12 12 16 2Z" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </>
  ),
  petal: (
    <>
      <path d="M16 2c5 4 7 9 0 14C9 11 11 6 16 2Zm14 14c-4 5-9 7-14 0 5-7 10-5 14 0ZM16 30c-5-4-7-9 0-14 7 5 5 10 0 14ZM2 16c4-5 9-7 14 0-5 7-10 5-14 0Z" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </>
  ),
}

function BlockprintPattern({ className = '', variant = 'diamond' }) {
  const patternId = `blockprint-${useId().replace(/:/g, '')}`

  return (
    <svg
      aria-hidden="true"
      className={`blockprint-pattern ${className}`.trim()}
      focusable="false"
      preserveAspectRatio="none"
      viewBox="0 0 128 128"
    >
      <defs>
        <pattern
          height="32"
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="32"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          >
            {patterns[variant] || patterns.diamond}
          </g>
        </pattern>
      </defs>
      <rect fill={`url(#${patternId})`} height="128" width="128" />
    </svg>
  )
}

export default BlockprintPattern

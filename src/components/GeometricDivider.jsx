function GeometricDivider({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={`geometric-divider ${className}`}
      fill="none"
      focusable="false"
      viewBox="0 0 152 24"
    >
      <path d="M1 12h26m98 0h26" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m52 12 8-8 8 8-8 8-8-8Z"
        fill="var(--color-accent-amber)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="m76 12 8-8 8 8-8 8-8-8Z"
        fill="var(--color-accent-coral)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="m100 12 8-8 8 8-8 8-8-8Z"
        fill="var(--color-accent-teal)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="12" fill="currentColor" r="2" />
      <circle cx="84" cy="12" fill="currentColor" r="2" />
      <circle cx="108" cy="12" fill="currentColor" r="2" />
    </svg>
  )
}

export default GeometricDivider

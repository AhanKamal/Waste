function CircularEconomyIllustration() {
  return (
    <svg
      aria-labelledby="circular-art-title circular-art-description"
      className="circular-art"
      role="img"
      viewBox="0 0 640 520"
    >
      <title id="circular-art-title">Materials moving through a circular journey</title>
      <desc id="circular-art-description">
        Original geometric artwork showing recovered materials moving around a
        loop toward another use.
      </desc>
      <defs>
        <pattern
          height="36"
          id="hero-jaali"
          patternUnits="userSpaceOnUse"
          width="36"
        >
          <path
            d="M18 0 36 18 18 36 0 18ZM0 18h36M18 0v36"
            fill="none"
            stroke="var(--color-brand-line)"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect
        fill="var(--color-warm-ivory)"
        height="500"
        rx="8"
        width="620"
        x="10"
        y="10"
      />
      <path
        d="M397 10h233v245H397z"
        fill="url(#hero-jaali)"
        opacity="0.7"
      />
      <circle
        cx="320"
        cy="262"
        fill="none"
        r="164"
        stroke="var(--color-mint)"
        strokeWidth="34"
      />
      <path
        d="M320 98a164 164 0 0 1 154 108M474 318a164 164 0 0 1-117 101M245 417A164 164 0 0 1 164 165"
        fill="none"
        stroke="var(--color-brand)"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path d="m467 191 17 20-25 3" fill="var(--color-brand)" />
      <path d="m367 409-26 13 3-25" fill="var(--color-brand)" />
      <path d="m169 181-10-25 25 7" fill="var(--color-brand)" />
      <circle
        cx="320"
        cy="262"
        fill="var(--color-white)"
        r="91"
        stroke="var(--color-border-strong)"
        strokeWidth="1.5"
      />
      <path
        d="m320 207 18 31-17 1-9 16-18-31 18 1 8-18Zm-32 31-19 31 17 1 9 16 18-31-18 1-7-18Zm64 0 19 31-17 1-9 16-18-31 18 1 7-18Z"
        fill="var(--color-brand)"
      />
      <text
        fill="var(--color-brand)"
        fontFamily="var(--font-family-sans)"
        fontSize="16"
        fontWeight="700"
        letterSpacing="3"
        textAnchor="middle"
        x="320"
        y="333"
      >
        LOOP
      </text>
      <g transform="translate(107 105)">
        <rect
          fill="var(--color-white)"
          height="76"
          rx="4"
          stroke="var(--color-border)"
          width="76"
        />
        <path
          d="M34 14h10v13l9 10v25H25V37l9-10V14Z"
          fill="var(--color-mint)"
          stroke="var(--color-brand)"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path d="M34 22h10" stroke="var(--color-brand)" strokeWidth="2" />
      </g>
      <g transform="translate(456 341)">
        <rect
          fill="var(--color-white)"
          height="76"
          rx="4"
          stroke="var(--color-border)"
          width="76"
        />
        <path
          d="M17 25h42v8H17zm4 13h34v13H21zm-4 18h42v5H17z"
          fill="var(--color-accent-amber)"
        />
      </g>
      <circle cx="482" cy="111" fill="var(--color-accent-terracotta)" r="8" />
      <path
        d="m137 374 16-16 16 16-16 16z"
        fill="var(--color-brand-leaf)"
      />
      <path
        d="M125 430h150"
        stroke="var(--color-brand-line)"
        strokeDasharray="2 7"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  )
}

export default CircularEconomyIllustration

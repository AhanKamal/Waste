function HeroJourneyIllustration() {
  return (
    <svg
      aria-labelledby="hero-journey-title hero-journey-description"
      className="hero-journey-art"
      role="img"
      viewBox="0 0 760 470"
    >
      <title id="hero-journey-title">
        A one-way journey from household pickup to recycling
      </title>
      <desc id="hero-journey-description">
        Original illustrations show a scheduled pickup, a collection vehicle,
        sorted materials, a recycler purchase, transportation and a processing
        facility connected in one forward direction.
      </desc>
      <defs>
        <pattern
          height="26"
          id="hero-blockprint-border"
          patternUnits="userSpaceOnUse"
          width="38"
        >
          <path
            d="m19 2 7 7-7 7-7-7 7-7Zm0 10 7 7-7 7-7-7 7-7Z"
            fill="none"
            stroke="var(--color-accent-turmeric)"
            strokeWidth="1.5"
          />
          <circle cx="19" cy="9" fill="var(--color-accent-coral)" r="1.5" />
          <circle cx="19" cy="19" fill="var(--color-accent-teal)" r="1.5" />
        </pattern>
        <marker
          id="hero-forward-arrow"
          markerHeight="9"
          markerWidth="9"
          orient="auto"
          refX="7"
          refY="4.5"
          viewBox="0 0 9 9"
        >
          <path d="M0 0 9 4.5 0 9z" fill="var(--color-brand)" />
        </marker>
      </defs>

      <rect
        fill="var(--color-warm-ivory)"
        height="468"
        stroke="var(--color-brand)"
        strokeWidth="2"
        width="758"
        x="1"
        y="1"
      />
      <rect fill="var(--color-brand)" height="26" width="760" />
      <rect fill="url(#hero-blockprint-border)" height="26" width="760" />
      <rect fill="var(--color-brand)" height="26" width="760" y="444" />
      <rect fill="url(#hero-blockprint-border)" height="26" width="760" y="444" />

      <path
        d="M82 235h82m44 0h82m44 0h82m44 0h82m44 0h82"
        fill="none"
        markerEnd="url(#hero-forward-arrow)"
        stroke="var(--color-brand)"
        strokeDasharray="3 7"
        strokeLinecap="round"
        strokeWidth="3"
      />

      <path
        d="M64 195v21m126 37v20m126-77v20m126 37v20m126-77v20m126 37v20"
        fill="none"
        stroke="var(--color-border-strong)"
        strokeDasharray="2 5"
        strokeLinecap="round"
        strokeWidth="2"
      />

      <g transform="translate(30 74)">
        <circle cx="42" cy="42" fill="var(--color-accent-amber)" opacity="0.35" r="42" />
        <path
          d="m11 40 31-27 31 27v39H11V40Z"
          fill="var(--color-white)"
          stroke="var(--color-brand)"
          strokeLinejoin="round"
          strokeWidth="3"
        />
        <path
          d="m5 41 37-32 37 32-6 7-31-26-31 26-6-7Z"
          fill="var(--color-accent-coral)"
          stroke="var(--color-brand)"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path d="M33 53h18v26H33z" fill="var(--color-accent-teal)" />
        <path d="M55 49h17v16H55z" fill="var(--color-accent-turmeric)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="M59 55h9m-9 5h9" stroke="var(--color-brand)" strokeWidth="1.5" />
        <path d="M14 68h10m41 11H9" stroke="var(--color-brand)" strokeWidth="2" />
      </g>
      <text
        fill="var(--color-brand)"
        fontFamily="var(--font-family-sans)"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1"
        textAnchor="middle"
        x="64"
        y="188"
      >
        PICKUP
      </text>

      <g transform="translate(144 284)">
        <path d="M3 19h53v35H3z" fill="var(--color-accent-teal)" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="M56 29h19l18 17v8H56z" fill="var(--color-accent-coral)" stroke="var(--color-brand)" strokeLinejoin="round" strokeWidth="3" />
        <path d="M63 34h10l12 12H63z" fill="var(--color-warm-ivory)" />
        <path d="M10 26h15v8H10zm20 0h19v8H30z" fill="var(--color-accent-turmeric)" />
        <path d="M14 41h35m-35 6h25" stroke="var(--color-white)" strokeWidth="2" />
        <circle cx="22" cy="58" fill="var(--color-ink)" r="9" />
        <circle cx="22" cy="58" fill="var(--color-warm-ivory)" r="4" />
        <circle cx="72" cy="58" fill="var(--color-ink)" r="9" />
        <circle cx="72" cy="58" fill="var(--color-warm-ivory)" r="4" />
      </g>
      <text
        fill="var(--color-brand)"
        fontFamily="var(--font-family-sans)"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1"
        textAnchor="middle"
        x="190"
        y="379"
      >
        COLLECT
      </text>

      <g transform="translate(276 82)">
        <circle cx="40" cy="39" fill="var(--color-accent-teal)" opacity="0.2" r="39" />
        <path d="M5 70h70v7H5z" fill="var(--color-brand)" />
        <path d="M12 77v8m56-8v8" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="M12 42h17v28H12z" fill="var(--color-accent-coral)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="M34 31h17v39H34z" fill="var(--color-accent-teal)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="M56 39h17v31H56z" fill="var(--color-accent-turmeric)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="M16 49h9m-9 7h9m-9 7h9m13-24h9m-9 8h9m-9 8h9m13-9h9m-9 8h9" stroke="var(--color-warm-ivory)" strokeWidth="2" />
        <path d="m19 24 6-7 6 7-6 7-6-7Zm22-9 5-6 6 6-6 6-5-6Zm21 10 6-7 6 7-6 7-6-7Z" fill="var(--color-accent-terracotta)" stroke="var(--color-brand)" strokeWidth="1.5" />
      </g>
      <text
        fill="var(--color-brand)"
        fontFamily="var(--font-family-sans)"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1"
        textAnchor="middle"
        x="316"
        y="188"
      >
        SORT
      </text>

      <g transform="translate(397 285)">
        <path d="M3 33h39v37H3z" fill="var(--color-accent-coral)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="M13 21h39v37H13z" fill="var(--color-accent-turmeric)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="M23 21v37m19-37v37" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="m58 7 28 7-8 30-28-7 8-30Z" fill="var(--color-white)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="m60 25 5 5 10-12" fill="none" stroke="var(--color-accent-teal)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        <path d="M4 78h81" stroke="var(--color-brand)" strokeDasharray="3 5" strokeWidth="2" />
      </g>
      <text
        fill="var(--color-brand)"
        fontFamily="var(--font-family-sans)"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1"
        textAnchor="middle"
        x="442"
        y="379"
      >
        PURCHASE
      </text>

      <g transform="translate(521 81)">
        <path d="M3 36h55v34H3z" fill="var(--color-accent-teal)" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="M58 45h18l18 17v8H58z" fill="var(--color-accent-terracotta)" stroke="var(--color-brand)" strokeLinejoin="round" strokeWidth="3" />
        <path d="M64 49h9l12 12H64z" fill="var(--color-warm-ivory)" />
        <path d="M11 43h19v11H11zm24 0h16v11H35z" fill="var(--color-accent-turmeric)" />
        <path d="M14 60h36" stroke="var(--color-white)" strokeWidth="2" />
        <path d="M12 28h29m-8-7 8 7-8 7" fill="none" stroke="var(--color-brand)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        <circle cx="22" cy="75" fill="var(--color-ink)" r="9" />
        <circle cx="22" cy="75" fill="var(--color-warm-ivory)" r="4" />
        <circle cx="75" cy="75" fill="var(--color-ink)" r="9" />
        <circle cx="75" cy="75" fill="var(--color-warm-ivory)" r="4" />
      </g>
      <text
        fill="var(--color-brand)"
        fontFamily="var(--font-family-sans)"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1"
        textAnchor="middle"
        x="568"
        y="188"
      >
        TRANSPORT
      </text>

      <g transform="translate(648 282)">
        <path
          d="M4 77V40l17 10V32l17 11V23h33v54H4Z"
          fill="var(--color-accent-terracotta)"
          stroke="var(--color-brand)"
          strokeLinejoin="round"
          strokeWidth="3"
        />
        <path d="M50 32V12h11v20" fill="var(--color-accent-coral)" stroke="var(--color-brand)" strokeWidth="2" />
        <path d="M55 9V2m-5 80 7-7 7 7 7-7 7 7" fill="none" stroke="var(--color-accent-teal)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        <path d="M14 60h7m8 0h7m8 0h7m8 0h7" stroke="var(--color-warm-ivory)" strokeWidth="4" />
        <circle cx="63" cy="15" fill="var(--color-accent-turmeric)" r="3" />
      </g>
      <text
        fill="var(--color-brand)"
        fontFamily="var(--font-family-sans)"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1"
        textAnchor="middle"
        x="694"
        y="379"
      >
        PROCESS
      </text>

      <g stroke="var(--color-border-strong)" strokeWidth="2">
        <circle cx="64" cy="235" fill="var(--color-accent-amber)" r="18" />
        <circle cx="190" cy="235" fill="var(--color-accent-coral)" r="18" />
        <circle cx="316" cy="235" fill="var(--color-accent-teal)" r="18" />
        <circle cx="442" cy="235" fill="var(--color-accent-indigo)" r="18" />
        <circle cx="568" cy="235" fill="var(--color-accent-turmeric)" r="18" />
        <circle cx="694" cy="235" fill="var(--color-accent-terracotta)" r="18" />
      </g>
      <g
        fill="var(--color-ink)"
        fontFamily="var(--font-family-sans)"
        fontSize="10"
        fontWeight="900"
        textAnchor="middle"
      >
        <text x="64" y="239">01</text>
        <text x="190" y="239">02</text>
        <text x="316" y="239">03</text>
        <text fill="var(--color-white)" x="442" y="239">04</text>
        <text x="568" y="239">05</text>
        <text x="694" y="239">06</text>
      </g>
    </svg>
  )
}

export default HeroJourneyIllustration

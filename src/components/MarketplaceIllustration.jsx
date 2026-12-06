function MarketplaceIllustration() {
  return (
    <svg
      aria-labelledby="marketplace-art-title marketplace-art-description"
      className="marketplace-art"
      role="img"
      viewBox="0 0 600 400"
    >
      <title id="marketplace-art-title">
        Verified material moving to a recycler
      </title>
      <desc id="marketplace-art-description">
        Colorful material bales, a verified lot tag and a recycler facility
        connected along a forward route.
      </desc>
      <defs>
        <pattern
          height="28"
          id="marketplace-blockprint"
          patternUnits="userSpaceOnUse"
          width="28"
        >
          <path
            d="M14 0 28 14 14 28 0 14 14 0Zm0 0v28M0 14h28"
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth="1"
          />
        </pattern>
        <marker
          id="marketplace-arrow"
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
      <rect fill="var(--color-accent-coral)" height="400" width="600" />
      <path d="M0 287c94-60 153-13 234 12 99 30 180-45 266-45 41 0 72 13 100 29v117H0V287Z" fill="var(--color-accent-amber)" />
      <path d="M405 0h195v206H405z" fill="url(#marketplace-blockprint)" opacity="0.35" />
      <circle cx="500" cy="111" fill="var(--color-accent-turmeric)" r="54" />

      <path
        d="M182 223h193m-14-14 14 14-14 14"
        fill="none"
        markerEnd="url(#marketplace-arrow)"
        stroke="var(--color-brand)"
        strokeDasharray="4 7"
        strokeLinecap="round"
        strokeWidth="4"
      />

      <g transform="translate(43 114)">
        <path d="M9 102h137v14H9z" fill="var(--color-brand)" />
        <path d="M25 116v26m104-26v26" stroke="var(--color-brand)" strokeWidth="7" />
        <path d="M17 56h55v46H17z" fill="var(--color-accent-teal)" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="M28 56v46m33-46v46" stroke="var(--color-warm-ivory)" strokeWidth="4" />
        <path d="M78 40h58v62H78z" fill="var(--color-accent-turmeric)" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="M91 40v62m32-62v62" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="M26 70h38m-38 12h38m43-29h29m-29 12h29" stroke="var(--color-white)" strokeWidth="4" />
        <path d="m22 34 8-11 8 11 8-11 8 11 8-11" fill="none" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="m97 26 6-7 6 7 6-7 6 7 6-7" fill="none" stroke="var(--color-brand)" strokeWidth="3" />
      </g>

      <g transform="translate(255 95)">
        <path d="m35 0 73 18-21 85-73-18L35 0Z" fill="var(--color-white)" stroke="var(--color-brand)" strokeWidth="4" />
        <circle cx="41" cy="30" fill="var(--color-accent-coral)" r="6" />
        <path d="m41 54 12 12 25-29" fill="none" stroke="var(--color-accent-teal)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" />
        <path d="M34 79h42" stroke="var(--color-brand)" strokeDasharray="3 5" strokeWidth="3" />
        <text fill="var(--color-brand)" fontFamily="var(--font-family-sans)" fontSize="10" fontWeight="800" letterSpacing="1.2" x="35" y="95">VERIFIED LOT</text>
      </g>

      <g transform="translate(411 188)">
        <path d="M0 49 71 0l71 49v111H0V49Z" fill="var(--color-brand)" />
        <path d="m-9 49 80-58 80 58-8 12-72-51-72 51-8-12Z" fill="var(--color-accent-turmeric)" stroke="var(--color-brand)" strokeWidth="3" />
        <path d="M17 63h108" stroke="var(--color-accent-coral)" strokeWidth="13" />
        <path d="M17 63h108" stroke="var(--color-warm-ivory)" strokeDasharray="3 8" strokeWidth="2" />
        <path d="M23 79h34v81H23z" fill="var(--color-accent-teal)" />
        <path d="M82 79h34v81H82z" fill="var(--color-accent-terracotta)" />
        <path d="M31 96h18m-18 12h18m41-12h18m-18 12h18" stroke="var(--color-warm-ivory)" strokeWidth="4" />
        <path d="M0 160h143" stroke="var(--color-warm-ivory)" strokeWidth="4" />
      </g>
      <g fill="var(--color-brand)" fontFamily="var(--font-family-sans)" fontSize="11" fontWeight="800" letterSpacing="1.3">
        <text x="54" y="286">SORTED MATERIAL</text>
        <text x="437" y="370">RECYCLER</text>
      </g>
      <path d="m366 60 8 8-8 8-8-8 8-8Z" fill="var(--color-accent-teal)" />
      <path d="m383 76 5 5-5 5-5-5 5-5Z" fill="var(--color-accent-turmeric)" />
    </svg>
  )
}

export default MarketplaceIllustration

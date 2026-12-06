const glyphs = {
  plastic: (
    <>
      <path d="M18 5h12v8l5 6v22H13V19l5-6V5Z" />
      <path d="M18 11h12M13 24h22M19 30h10" />
    </>
  ),
  paper: (
    <>
      <path d="M13 7h17l8 8v26H13z" />
      <path d="M30 7v9h8M19 24h13M19 30h13M19 36h9" />
    </>
  ),
  metal: (
    <>
      <path d="m8 17 24-9 9 6-24 9-9-6Z" />
      <path d="m8 17 9 6v18l-9-6V17ZM17 23l24-9v18l-24 9V23Z" />
      <path d="m23 24 11-4" />
    </>
  ),
  glass: (
    <>
      <path d="M18 6h12v7l4 5v23H14V18l4-5V6Z" />
      <path d="M18 13h12M14 25h20M21 31h6" />
    </>
  ),
  electronics: (
    <>
      <rect height="24" rx="2" width="24" x="12" y="12" />
      <path d="M19 19h10v10H19zM18 6v6m6-6v6m6-6v6M18 36v6m6-6v6m6-6v6M6 18h6m-6 6h6m-6 6h6m24-12h6m-6 6h6m-6 6h6" />
    </>
  ),
}

function MaterialGlyph({ kind }) {
  return (
    <svg
      aria-hidden="true"
      className={`material-glyph material-glyph-${kind}`}
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 48 48"
    >
      {glyphs[kind]}
    </svg>
  )
}

export default MaterialGlyph

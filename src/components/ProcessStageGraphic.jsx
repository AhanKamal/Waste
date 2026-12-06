import BlockprintPattern from './BlockprintPattern.jsx'

const icons = {
  pickup: (
    <>
      <path d="m18 39 22-18 22 18v34H18V39Z" fill="var(--color-warm-ivory)" />
      <path d="m13 40 27-23 27 23-5 6-22-19-22 19-5-6Z" fill="var(--color-accent-coral)" />
      <rect fill="var(--color-accent-teal)" height="26" width="17" x="31" y="47" />
      <path d="M56 26h23v21H56z" fill="var(--color-white)" stroke="var(--color-brand)" strokeWidth="2" />
      <path d="M56 32h23" stroke="var(--color-accent-coral)" strokeWidth="3" />
      <path d="M62 37v5m11-5v5" stroke="var(--color-brand)" strokeWidth="2" />
      <path d="M25 57h4m-4 7h4m-4 7h4" stroke="var(--color-white)" strokeWidth="2" />
    </>
  ),
  collection: (
    <>
      <path d="M14 37h43v27H14z" fill="var(--color-accent-teal)" />
      <path d="M57 44h14l13 13v7H57z" fill="var(--color-accent-coral)" />
      <path d="M63 48h7l9 9H63z" fill="var(--color-warm-ivory)" />
      <path d="M20 44h29v5H20zm0 9h20v4H20z" fill="var(--color-accent-turmeric)" />
      <circle cx="29" cy="67" fill="var(--color-brand)" r="7" />
      <circle cx="69" cy="67" fill="var(--color-brand)" r="7" />
      <circle cx="29" cy="67" fill="var(--color-warm-ivory)" r="3" />
      <circle cx="69" cy="67" fill="var(--color-warm-ivory)" r="3" />
      <path d="M20 30h29" stroke="var(--color-brand)" strokeDasharray="3 4" strokeWidth="2" />
    </>
  ),
  sorting: (
    <>
      <path d="M13 68h70v7H13z" fill="var(--color-brand)" />
      <path d="M21 75v7m54-7v7" stroke="var(--color-brand)" strokeWidth="3" />
      <path d="M19 48h16v20H19z" fill="var(--color-accent-coral)" />
      <path d="M40 39h16v29H40z" fill="var(--color-accent-teal)" />
      <path d="M61 45h16v23H61z" fill="var(--color-accent-turmeric)" />
      <path d="M23 53h8m-8 6h8m13-13h8m-8 6h8m13-1h8m-8 6h8" stroke="var(--color-warm-ivory)" strokeWidth="2" />
      <path d="M14 31h68" stroke="var(--color-brand)" strokeDasharray="3 4" strokeWidth="2" />
      <circle cx="26" cy="24" fill="var(--color-accent-turmeric)" r="5" />
      <path d="m49 18 6 6-6 6-6-6 6-6Z" fill="var(--color-accent-coral)" />
      <circle cx="70" cy="24" fill="var(--color-accent-teal)" r="5" />
    </>
  ),
  marketplace: (
    <>
      <path d="M15 46h32v29H15z" fill="var(--color-accent-teal)" />
      <path d="M19 37h32v29H19z" fill="var(--color-accent-turmeric)" stroke="var(--color-brand)" strokeWidth="2" />
      <path d="M25 37v29m20-29v29" stroke="var(--color-brand)" strokeWidth="2" />
      <path d="M52 51h20l11 11v13H52z" fill="var(--color-accent-coral)" />
      <path d="M57 57h11l7 7H57z" fill="var(--color-warm-ivory)" />
      <circle cx="61" cy="76" fill="var(--color-brand)" r="5" />
      <circle cx="76" cy="76" fill="var(--color-brand)" r="5" />
      <path d="m62 28 20 5-5 18-20-5 5-18Z" fill="var(--color-white)" stroke="var(--color-brand)" strokeWidth="2" />
      <path d="m64 40 4 4 7-8" fill="none" stroke="var(--color-accent-teal)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
    </>
  ),
  transportation: (
    <>
      <path d="M13 38h45v30H13z" fill="var(--color-accent-teal)" />
      <path d="M58 46h13l13 13v9H58z" fill="var(--color-accent-terracotta)" />
      <path d="M64 50h6l9 9H64z" fill="var(--color-warm-ivory)" />
      <path d="M19 44h32v6H19zm0 10h22v5H19z" fill="var(--color-accent-turmeric)" />
      <circle cx="28" cy="70" fill="var(--color-brand)" r="7" />
      <circle cx="70" cy="70" fill="var(--color-brand)" r="7" />
      <circle cx="28" cy="70" fill="var(--color-warm-ivory)" r="3" />
      <circle cx="70" cy="70" fill="var(--color-warm-ivory)" r="3" />
      <path d="M17 29h32m-8-7 8 7-8 7" fill="none" stroke="var(--color-brand)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
    </>
  ),
  processing: (
    <>
      <path d="M13 75V46l17 10V38l17 12V28h34v47H13Z" fill="var(--color-accent-terracotta)" />
      <path d="M13 75V46l17 10V38l17 12V28h34v47H13Z" fill="none" stroke="var(--color-brand)" strokeLinejoin="round" strokeWidth="3" />
      <path d="M56 38V19h10v19" fill="var(--color-accent-coral)" stroke="var(--color-brand)" strokeWidth="2" />
      <path d="M61 15v-7" stroke="var(--color-brand)" strokeDasharray="2 3" strokeWidth="2" />
      <path d="M22 64h7m9 0h7m9 0h7m9 0h7" stroke="var(--color-warm-ivory)" strokeWidth="4" />
      <path d="m52 85 7-8 7 8 7-8 7 8" fill="none" stroke="var(--color-accent-teal)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
    </>
  ),
}

function ProcessStageGraphic({ stage }) {
  const markerId = `process-stage-arrow-${stage.id}`

  return (
    <div
      className={`process-emblem process-emblem--${stage.id}`}
      data-accent={stage.accent}
      data-stage={stage.id}
    >
      {stage.motif && (
        <BlockprintPattern
          className="process-emblem-pattern"
          variant={stage.motif}
        />
      )}
      <svg
        aria-hidden="true"
        className="process-circular-arrow"
        focusable="false"
        viewBox="0 0 160 160"
      >
        <defs>
          <marker
            id={markerId}
            markerHeight="11"
            markerWidth="11"
            markerUnits="userSpaceOnUse"
            orient="auto"
            refX="8"
            refY="5.5"
            viewBox="0 0 11 11"
          >
            <path d="M0 0 11 5.5 0 11z" fill="var(--color-brand)" />
          </marker>
        </defs>
        <circle
          className="process-emblem-disc"
          cx="80"
          cy="80"
          r="43"
        />
        <path
          className="process-arrow-path"
          d="M115 41A53 53 0 1 1 77 27"
          markerEnd={`url(#${markerId})`}
          pathLength="1"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="process-stage-icon"
        focusable="false"
        viewBox="0 0 96 96"
      >
        {icons[stage.id]}
      </svg>
      <span className="process-stage-number">{stage.number}</span>
    </div>
  )
}

export default ProcessStageGraphic

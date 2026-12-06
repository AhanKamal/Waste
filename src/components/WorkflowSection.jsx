import { useEffect, useRef, useState } from 'react'
import GeometricDivider from './GeometricDivider.jsx'
import ProcessStageGraphic from './ProcessStageGraphic.jsx'

const stages = [
  {
    number: '01',
    id: 'pickup',
    title: 'Pickup Request',
    description: 'The consumer schedules a waste pickup through LOOP.',
    accent: 'saffron',
    motif: 'petal',
  },
  {
    number: '02',
    id: 'collection',
    title: 'Waste Collection',
    description: "A LOOP collector collects waste from the consumer's location.",
    accent: 'coral',
  },
  {
    number: '03',
    id: 'sorting',
    title: 'Sorting & Verification',
    description: 'Collected material is classified, weighed and verified.',
    accent: 'teal',
    motif: 'diamond',
  },
  {
    number: '04',
    id: 'marketplace',
    title: 'Recycler Marketplace',
    description: 'Recyclers browse verified material and purchase available lots.',
    accent: 'indigo',
    motif: 'lattice',
  },
  {
    number: '05',
    id: 'transportation',
    title: 'Transportation',
    description: "Purchased material is transported to the recycler's facility.",
    accent: 'turmeric',
  },
  {
    number: '06',
    id: 'processing',
    title: 'Recycling & Processing',
    description: 'The recycler processes waste into reusable materials.',
    accent: 'terracotta',
  },
]

const supportsIntersectionObserver =
  typeof IntersectionObserver !== 'undefined'

function ProcessConnector({ number }) {
  const markerId = `process-down-arrow-${number}`

  return (
    <div
      aria-hidden="true"
      className="process-connector"
      style={{ '--connector-delay': `${(number - 1) * 120}ms` }}
    >
      <svg className="process-connector-svg" focusable="false" viewBox="0 0 96 64">
        <defs>
          <marker
            id={markerId}
            markerHeight="8"
            markerWidth="8"
            orient="auto"
            refX="4"
            refY="4"
            viewBox="0 0 8 8"
          >
            <path d="M0 0 8 4 0 8z" fill="var(--connector-color)" />
          </marker>
        </defs>
        <path className="process-connector-track" d="M48 2v56" />
        <path
          className="process-connector-reveal"
          d="M48 2v54"
          markerEnd={`url(#${markerId})`}
          pathLength="1"
        />
      </svg>
      <span className="process-particle" />
    </div>
  )
}

function WorkflowSection() {
  const sectionRef = useRef(null)
  const [activeStage, setActiveStage] = useState(0)
  const [visibleStages, setVisibleStages] = useState(() =>
    supportsIntersectionObserver
      ? new Set([0])
      : new Set(stages.map((_, index) => index)),
  )

  useEffect(() => {
    const section = sectionRef.current

    if (!supportsIntersectionObserver || !section) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((entry) => entry.isIntersecting)

        if (intersecting.length === 0) {
          return
        }

        const mostVisible = [...intersecting].sort(
          (first, second) => second.intersectionRatio - first.intersectionRatio,
        )[0]
        setActiveStage(Number(mostVisible.target.dataset.stepIndex))
        setVisibleStages((current) => {
          const next = new Set(current)
          intersecting.forEach((entry) => {
            next.add(Number(entry.target.dataset.stepIndex))
          })
          return next
        })
      },
      { rootMargin: '-34% 0px -40% 0px', threshold: [0, 0.25, 0.6, 1] },
    )

    section.querySelectorAll('.process-stage').forEach((stage) => {
      observer.observe(stage)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section
      aria-labelledby="process-title"
      className="process-section"
      id="how-it-works"
      ref={sectionRef}
    >
      <div className="container">
        <div className="process-heading">
          <div>
            <p className="eyebrow">The journey from pickup to processing</p>
            <h2 id="process-title">A clear, one-way route for every handoff.</h2>
            <GeometricDivider className="process-divider" />
          </div>
          <p>
            Six hand-offs move material in one direction. The final stage is
            recycling and processing—there is no return to the pickup request.
          </p>
        </div>

        <ol aria-label="Waste pickup to recycling process" className="process-sequence">
          {stages.map((stage, index) => (
            <li
              className={[
                'process-stage',
                index % 2 === 0
                  ? 'process-stage--right'
                  : 'process-stage--left',
                visibleStages.has(index) ? 'is-visible' : '',
                activeStage === index ? 'is-active' : '',
                index === stages.length - 1 ? 'process-stage--terminal' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              data-accent={stage.accent}
              data-step-index={index}
              key={stage.id}
            >
              <div className="process-stage-row">
                <ProcessStageGraphic stage={stage} />
                <div className="process-stage-copy">
                  <p className="process-stage-kicker">
                    <span>Stage {stage.number}</span>
                    {index === stages.length - 1 && (
                      <span className="process-endpoint-label">Final step</span>
                    )}
                  </p>
                  <h3>{stage.title}</h3>
                  <p className="process-stage-description">{stage.description}</p>
                </div>
              </div>
              {index < stages.length - 1 && (
                <ProcessConnector number={index + 1} />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default WorkflowSection

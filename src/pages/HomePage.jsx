import { ArrowRight, ArrowUpRight, Recycle } from 'lucide-react'
import { Link } from 'react-router-dom'
import BlockprintPattern from '../components/BlockprintPattern.jsx'
import Button from '../components/Button.jsx'
import GeometricDivider from '../components/GeometricDivider.jsx'
import HeroJourneyIllustration from '../components/HeroJourneyIllustration.jsx'
import MarketplaceIllustration from '../components/MarketplaceIllustration.jsx'
import MaterialGlyph from '../components/MaterialGlyph.jsx'
import WorkflowSection from '../components/WorkflowSection.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

const materials = [
  {
    kind: 'plastic',
    name: 'Plastic',
    detail: 'Bottles, containers and packaging',
  },
  {
    kind: 'paper',
    name: 'Paper',
    detail: 'Cardboard and recovered fibre',
  },
  {
    kind: 'metal',
    name: 'Metal',
    detail: 'Ferrous and non-ferrous scrap',
  },
  {
    kind: 'glass',
    name: 'Glass',
    detail: 'Bottles and reusable cullet',
  },
  {
    kind: 'electronics',
    name: 'Electronics',
    detail: 'Devices and recoverable components',
  },
]

function HomePage() {
  usePageTitle('LOOP | A better route for materials')

  return (
    <>
      <section aria-labelledby="hero-title" className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true" className="eyebrow-dot" />
              A clearer journey for useful materials
            </p>
            <GeometricDivider className="hero-divider" />
            <h1 id="hero-title">
              From pickup
              <br />
              to a <span>new purpose.</span>
            </h1>
            <p className="hero-description">
              LOOP is designed to connect pickup requests with collection,
              verified sorting, recycler purchasing and transportation—so
              reusable materials can move toward processing.
            </p>
            <div className="hero-actions">
              <Button to="/register?role=customer" variant="saffron">
                Start as a customer <ArrowUpRight aria-hidden="true" size={17} />
              </Button>
              <Link className="hero-secondary-link" to="/register?role=recycler">
                For recyclers <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
            <p className="hero-caption">
              One forward route, from request to processing.
            </p>
          </div>

          <figure className="hero-art-figure">
            <HeroJourneyIllustration />
            <figcaption className="hero-art-caption">
              Pickup · collection · sorting · purchase · processing
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-labelledby="materials-title"
        className="materials-section"
        id="materials"
      >
        <BlockprintPattern
          className="materials-pattern"
          variant="diamond"
        />
        <div className="container">
          <div className="section-heading materials-heading">
            <div>
              <p className="eyebrow">A useful next chapter starts here</p>
              <h2 id="materials-title">
                What can be
                <br />
                <span>recovered.</span>
              </h2>
            </div>
            <p className="section-intro">
              Different materials need different handling. Clear categories
              help households, collectors and recyclers understand what is
              moving through the marketplace.
            </p>
          </div>

          <ul className="material-gallery">
            {materials.map((material, index) => (
              <li
                className={`material-item material-item-${index + 1}`}
                key={material.name}
              >
                <span className="material-symbol">
                  <MaterialGlyph kind={material.kind} />
                </span>
                <h3>{material.name}</h3>
                <p>{material.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WorkflowSection />

      <section
        aria-labelledby="audiences-title"
        className="audiences-section"
      >
        <BlockprintPattern
          className="audiences-pattern"
          variant="rosette"
        />
        <div className="container">
          <div className="audiences-heading">
            <p className="eyebrow">Designed for both ends of the journey</p>
            <h2 id="audiences-title">Useful to the people moving material.</h2>
          </div>
          <div className="audiences-grid">
            <article className="audience audience--household">
              <p className="audience-kicker">01 / For households</p>
              <h3>A clearer way to request collection.</h3>
              <p>
                Describe the material and request a pickup, with a defined
                hand-off toward sorting and verification.
              </p>
              <ul>
                <li>Start with the material you need collected.</li>
                <li>Make the pickup request clear.</li>
                <li>Understand what comes after collection.</li>
              </ul>
              <Link className="audience-link" to="/register?role=customer">
                Start as a customer <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </article>
            <article className="audience audience--recycler">
              <p className="audience-kicker">02 / For recyclers</p>
              <h3>Better context for recovered material.</h3>
              <p>
                Review verified material details and coordinate purchasing
                and transportation through one marketplace journey.
              </p>
              <ul>
                <li>See the material category and verification context.</li>
                <li>Coordinate purchase of available lots.</li>
                <li>Plan the onward move to processing.</li>
              </ul>
              <Link className="audience-link" to="/register?role=recycler">
                Explore for recyclers <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="recycler-title"
        className="recycler-section"
        id="recycler-marketplace"
      >
        <BlockprintPattern
          className="recycler-pattern"
          variant="lattice"
        />
        <div className="container recycler-layout">
          <figure className="recycler-art-figure">
            <MarketplaceIllustration />
            <figcaption className="recycler-art-caption">
              A clearer handoff from material listing to recycler review.
            </figcaption>
          </figure>
          <div className="recycler-copy">
            <p className="eyebrow">
              <Recycle aria-hidden="true" size={17} />
              Built around useful exchanges
            </p>
            <h2 id="recycler-title">
              A clearer market for recovered material.
            </h2>
            <p>
              LOOP is designed to give recyclers a place to review material
              details, coordinate offers and keep purchase and transport
              information together.
            </p>
            <p>
              Listings and transaction activity will reflect actual
              participating recyclers—not sample inventory or estimated
              demand.
            </p>
            <Link className="text-link" to="/login">
              Sign in to LOOP <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="impact-title" className="impact-section">
        <BlockprintPattern
          className="impact-pattern"
          variant="petal"
        />
        <div className="container impact-content">
          <div className="impact-copy">
            <GeometricDivider className="impact-divider" />
            <p className="eyebrow">Trust is built at every hand-off</p>
            <h2 id="impact-title">Impact deserves real records.</h2>
            <p>
              Material classification, weight and verification give each
              hand-off context. LOOP will share impact totals only when they
              can be calculated from verified collection, transaction and
              recycling records—not estimates.
            </p>
          </div>
          <ul aria-label="What a verified hand-off means" className="trust-list">
            <li><span>01</span> Material described and classified</li>
            <li><span>02</span> Weight and quality verified</li>
            <li><span>03</span> Processing is the final stage</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="join-title" className="join-section">
        <div className="container join-content">
          <div>
            <GeometricDivider className="join-divider" />
            <p className="eyebrow">The next useful step</p>
            <h2 id="join-title">Give good material a way forward.</h2>
          </div>
          <div className="join-actions">
            <Button to="/register?role=customer" variant="ink">
              Create an account <ArrowRight aria-hidden="true" size={17} />
            </Button>
            <Link className="join-signin" to="/login">
              I already have an account
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage

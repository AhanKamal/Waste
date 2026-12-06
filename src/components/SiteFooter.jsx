import { Link } from 'react-router-dom'
import BlockprintPattern from './BlockprintPattern.jsx'
import LoopBrandMark from './LoopBrandMark.jsx'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <BlockprintPattern
        className="footer-pattern"
        variant="rosette"
      />
      <div className="container footer-content">
        <Link aria-label="Loop home" className="brand footer-brand" to="/">
          <LoopBrandMark />
          <span>LOOP</span>
        </Link>
        <p>Making useful things out of what we leave behind.</p>
        <span className="footer-note">A more resourceful way forward.</span>
      </div>
    </footer>
  )
}

export default SiteFooter

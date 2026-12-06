import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import LoopBrandMark from './LoopBrandMark.jsx'

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link aria-label="LOOP home" className="brand" to="/">
          <LoopBrandMark />
          <span>LOOP</span>
        </Link>

        <nav aria-label="Main navigation" className="main-nav">
          <a href="#how-it-works">How it works</a>
          <a href="#materials">Materials</a>
          <a href="#recycler-marketplace">For recyclers</a>
        </nav>

        <div className="header-actions">
          <Link className="header-sign-in" to="/login">
            Sign in
          </Link>
          <Button className="header-join" to="/register?role=customer">
            Get started <ArrowUpRight aria-hidden="true" size={16} />
          </Button>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader

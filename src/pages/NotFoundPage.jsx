import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle.js'

function NotFoundPage() {
  usePageTitle('Page not found | Loop')

  return (
    <section aria-labelledby="not-found-title" className="not-found container">
      <p className="eyebrow">404 · Page not found</p>
      <h1 id="not-found-title">This page didn’t make the trip.</h1>
      <p>That address may have changed. Let’s get you back on the right track.</p>
      <Link className="button button-primary" to="/">
        Back to home
      </Link>
    </section>
  )
}

export default NotFoundPage

import { Link, useLocation } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle.js'

function AccountActionPage() {
  const { pathname } = useLocation()
  const isRegistration = pathname === '/register'
  const title = isRegistration ? 'Customer registration' : 'Password help'
  const description = isRegistration
    ? 'Customer account creation will be available when account services are connected.'
    : 'Password recovery will be available when account services are connected.'

  usePageTitle(`${title} | Loop`)

  return (
    <main aria-labelledby="account-action-title" className="account-action">
      <p className="eyebrow">Account services</p>
      <h1 id="account-action-title">{title} is not connected yet.</h1>
      <p>{description}</p>
      <Link className="button button-primary" to="/login">
        Back to sign in
      </Link>
    </main>
  )
}

export default AccountActionPage

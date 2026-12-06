import { Link, NavLink } from 'react-router-dom'
import { ACCOUNT_ROLES } from '../constants/accountRoles.js'

function AccountNavigation({ user }) {
  const accountRole = ACCOUNT_ROLES.find(
    (availableRole) => availableRole.value === user.role,
  )

  if (!accountRole) {
    return null
  }

  return (
    <header className="account-shell-header">
      <Link aria-label="Loop home" className="login-brand" to="/">
        LOOP
      </Link>
      <span className="account-shell-role">{accountRole.label} account</span>
      <nav aria-label="Account navigation" className="account-shell-nav">
        <NavLink end to={accountRole.dashboardPath}>
          Overview
        </NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </header>
  )
}

export default AccountNavigation

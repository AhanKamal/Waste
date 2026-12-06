import { Link } from 'react-router-dom'
import AccountNavigation from '../components/AccountNavigation.jsx'
import ProfileAccessSummary from '../components/ProfileAccessSummary.jsx'
import RequireRole from '../components/RequireRole.jsx'
import { useAccountAccess } from '../context/AccountAccessContext.jsx'
import { ACCOUNT_ROLES } from '../constants/accountRoles.js'
import { usePageTitle } from '../hooks/usePageTitle.js'

function AccountSettingsContent() {
  const { user } = useAccountAccess()
  const accountRole = ACCOUNT_ROLES.find(
    (role) => role.value === user.role,
  )

  return (
    <main className="account-page">
      <AccountNavigation user={user} />
      <div className="account-page-content">
        <p className="eyebrow">Account settings</p>
        <h1>Settings</h1>
        <p className="account-page-intro">
          Review your account status and access requirements.
        </p>

        <ProfileAccessSummary user={user} />

        <section aria-labelledby="account-details-title" className="account-section">
          <div className="account-section-heading">
            <div>
              <p className="eyebrow">Account information</p>
              <h2 id="account-details-title">Account details</h2>
            </div>
          </div>
          <dl className="account-details-list">
            <div>
              <dt>Account ID</dt>
              <dd>{user.accountId || 'Not provided by account service'}</dd>
            </div>
            <div>
              <dt>Account type</dt>
              <dd>{accountRole?.label ?? user.role}</dd>
            </div>
            <div>
              <dt>Account status</dt>
              <dd>{user.status}</dd>
            </div>
            {(user.role === 'vendor' || user.role === 'recycler') && (
              <div>
                <dt>Application approval</dt>
                <dd>{user.applicationApprovalStatus ?? 'Not confirmed'}</dd>
              </div>
            )}
            {(user.role === 'manager' || user.role === 'admin') && (
              <div>
                <dt>Admin provisioning</dt>
                <dd>{user.adminProvisioned === true ? 'Confirmed' : 'Not confirmed'}</dd>
              </div>
            )}
          </dl>
          <Link className="form-link" to="/profile">
            Update profile details
          </Link>
        </section>

        <section aria-labelledby="security-settings-title" className="account-section">
          <div className="account-section-heading">
            <div>
              <p className="eyebrow">Security</p>
              <h2 id="security-settings-title">Sign-in and security</h2>
            </div>
          </div>
          <p>
            Password changes and linked sign-in provider management will appear
            here when their authenticated account services are connected. This
            page does not simulate security changes.
          </p>
        </section>
      </div>
    </main>
  )
}

function AccountSettingsPage() {
  usePageTitle('Account settings | Loop')

  return (
    <RequireRole>
      <AccountSettingsContent />
    </RequireRole>
  )
}

export default AccountSettingsPage

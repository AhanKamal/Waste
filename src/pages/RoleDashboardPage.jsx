import AccountNavigation from '../components/AccountNavigation.jsx'
import ProfileAccessSummary from '../components/ProfileAccessSummary.jsx'
import RequireRole from '../components/RequireRole.jsx'
import { ACCOUNT_ROLES } from '../constants/accountRoles.js'
import { useAccountAccess } from '../context/AccountAccessContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

function RoleDashboardContent({ accountRole }) {
  const { user } = useAccountAccess()

  return (
    <main className="account-page">
      <AccountNavigation user={user} />
      <div className="account-page-content">
        <section aria-labelledby="dashboard-title">
          <p className="eyebrow">Account workspace</p>
          <h1 id="dashboard-title">{accountRole.label} dashboard</h1>
          <p>
            Review your LOOP account and profile progress. Incomplete profiles
            can use this dashboard in read-only mode.
          </p>
        </section>

        <ProfileAccessSummary user={user} />

        <section aria-labelledby="dashboard-details-title" className="account-section">
          <div className="account-section-heading">
            <div>
              <p className="eyebrow">Account overview</p>
              <h2 id="dashboard-details-title">Your account</h2>
            </div>
          </div>
          <dl className="account-details-list">
            <div>
              <dt>Account ID</dt>
              <dd>{user.accountId || 'Not provided by account service'}</dd>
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
          </dl>
          <p className="account-page-intro">
            LOOP checks operational permissions on the backend for every
            relevant action. Changing profile or application status does not
            bypass those checks.
          </p>
        </section>
      </div>
    </main>
  )
}

function RoleDashboardPage({ role }) {
  const accountRole = ACCOUNT_ROLES.find(
    (availableRole) => availableRole.value === role,
  )

  usePageTitle(
    accountRole ? `${accountRole.label} dashboard | Loop` : 'Dashboard | Loop',
  )

  if (!accountRole) {
    return null
  }

  return (
    <RequireRole role={accountRole.value}>
      <RoleDashboardContent accountRole={accountRole} />
    </RequireRole>
  )
}

export default RoleDashboardPage

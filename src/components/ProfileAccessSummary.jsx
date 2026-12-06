import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import { useAccountAccess } from '../context/AccountAccessContext.jsx'
import {
  getOperationalAccessState,
  getProfileCompletionPercentage,
} from '../utils/profileAccess.js'

function ProfileAccessSummary({ user }) {
  const { refreshSession } = useAccountAccess()
  const [refreshing, setRefreshing] = useState(false)
  const [refreshMessage, setRefreshMessage] = useState('')
  const percentage = getProfileCompletionPercentage(user)
  const isComplete = user.profileCompletionStatus === 'complete'
  const missingFields = Array.isArray(user.missingRequiredFields)
    ? user.missingRequiredFields.filter(
        (field) => typeof field === 'string' && field.trim(),
      )
    : []
  const operationalAccess = getOperationalAccessState(user)

  async function handleRefresh() {
    setRefreshing(true)
    setRefreshMessage('')
    const refreshedUser = await refreshSession()
    setRefreshMessage(
      refreshedUser
        ? 'Access status refreshed.'
        : 'LOOP could not verify the latest access status. Please sign in again.',
    )
    setRefreshing(false)
  }

  return (
    <section aria-labelledby="profile-access-title" className="profile-access">
      <div className="profile-access-heading">
        <div>
          <p className="eyebrow">Profile completion</p>
          <h2 id="profile-access-title">
            {isComplete ? 'Your profile is complete.' : 'Complete your profile.'}
          </h2>
        </div>
        <p className="profile-percentage">
          {percentage === null ? '—' : `${percentage}%`}
        </p>
      </div>

      {percentage === null ? (
        <p className="profile-access-copy">
          Profile completion has not been reported by the account service.
          Operational actions remain restricted until LOOP verifies the
          required details.
        </p>
      ) : (
        <progress
          aria-label={`Profile completion: ${percentage}%`}
          className="profile-progress"
          max="100"
          value={percentage}
        />
      )}

      {missingFields.length > 0 ? (
        <div className="profile-missing-fields">
          <p>Still required:</p>
          <ul>
            {missingFields.map((field) => (
              <li key={field}>{field}</li>
            ))}
          </ul>
        </div>
      ) : (
        !isComplete && (
          <p className="profile-access-copy">
            Review your profile to see which mandatory details are still
            needed. You can save partial changes and return later.
          </p>
        )
      )}

      {!isComplete && (
        <Link className="button button-primary profile-complete-action" to="/profile">
          Complete Profile
        </Link>
      )}

      <div
        aria-live="polite"
        className={`operational-access ${
          operationalAccess.allowed ? 'is-available' : 'is-restricted'
        }`}
      >
        <h3>
          {operationalAccess.allowed
            ? 'Operational access requirements met'
            : 'Read-only dashboard'}
        </h3>
        {operationalAccess.allowed ? (
          <p>
            Your account meets its current role requirements. LOOP still checks
            permissions on every operational request.
          </p>
        ) : (
          <>
            <p>Operational actions are unavailable until:</p>
            <ul>
              {operationalAccess.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className="profile-access-refresh">
        <Button
          disabled={refreshing}
          onClick={handleRefresh}
          type="button"
          variant="secondary"
        >
          {refreshing ? 'Refreshing…' : 'Refresh access status'}
        </Button>
        {refreshMessage && <p role="status">{refreshMessage}</p>}
      </div>
    </section>
  )
}

export default ProfileAccessSummary

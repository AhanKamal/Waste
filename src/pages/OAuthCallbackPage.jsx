import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getDashboardPath, normalizeAccountRole } from '../constants/accountRoles.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import {
  getCurrentSession,
  getOAuthErrorMessage,
} from '../services/authService.js'

const REGISTRATION_PATHS = {
  CONSUMER_REGISTRATION_REQUIRED: '/register?role=consumer',
  RECYCLER_ONBOARDING_REQUIRED: '/register?role=recycler',
  VENDOR_ONBOARDING_REQUIRED: '/register?role=vendor',
}

const ACCOUNT_STATUS_MESSAGES = {
  disabled: 'This account is disabled. Contact LOOP support for help.',
  pending:
    'This account is awaiting review or verification. Check your email for next steps.',
  rejected:
    'This account application was not approved. Contact LOOP support for help.',
  suspended: 'This account is suspended. Contact LOOP support for help.',
}

function normalizeOAuthCode(code) {
  return code?.replace(/-/g, '_').toUpperCase()
}

function OAuthCallbackPage() {
  usePageTitle('Completing sign in | Loop')

  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const callbackError = searchParams.get('error')
  const [sessionError, setSessionError] = useState(null)

  useEffect(() => {
    let active = true

    if (callbackError) {
      return () => {
        active = false
      }
    }

    getCurrentSession()
      .then((response) => {
        if (!active) {
          return
        }

        const role = normalizeAccountRole(response?.user?.role)
        const status = response?.user?.status
        const dashboardPath = getDashboardPath(role)

        if (!['active', 'pending'].includes(status)) {
          setSessionError({
            message:
              ACCOUNT_STATUS_MESSAGES[status] ??
              'The authentication service did not confirm an active account.',
          })
          return
        }

        if (!dashboardPath) {
          setSessionError({
            message:
              'The authentication service did not return a valid LOOP account role.',
          })
          return
        }

        navigate(dashboardPath, { replace: true })
      })
      .catch((requestError) => {
        if (active) {
          setSessionError({
            code: requestError?.code,
            message: getOAuthErrorMessage(requestError),
          })
        }
      })

    return () => {
      active = false
    }
  }, [callbackError, navigate])

  const error = callbackError
    ? {
        code: callbackError,
        message: getOAuthErrorMessage(callbackError),
      }
    : sessionError
  const registrationPath = REGISTRATION_PATHS[normalizeOAuthCode(error?.code)]

  return (
    <main aria-labelledby="oauth-callback-title" className="account-action">
      <p className="eyebrow">LOOP account</p>
      {error ? (
        <>
          <h1 id="oauth-callback-title">Sign-in could not be completed.</h1>
          <p role="alert">{error.message}</p>
          {registrationPath && (
            <Link className="button button-primary" to={registrationPath}>
              Continue to the relevant registration
            </Link>
          )}
          <Link className="form-link" to="/login">
            Back to sign in
          </Link>
        </>
      ) : (
        <>
          <h1 id="oauth-callback-title">Completing sign in.</h1>
          <p aria-live="polite">
            Verifying your LOOP account and session…
          </p>
        </>
      )}
    </main>
  )
}

export default OAuthCallbackPage

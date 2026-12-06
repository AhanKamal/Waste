import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { normalizeAccountRole } from '../constants/accountRoles.js'
import { AccountAccessContext } from '../context/AccountAccessContext.jsx'
import { getCurrentSession } from '../services/authService.js'
import { ApiError } from '../services/apiClient.js'

function getSessionUser(response) {
  const accountRole = normalizeAccountRole(response?.user?.role)

  if (
    !response?.user ||
    !accountRole ||
    typeof response.user.status !== 'string'
  ) {
    throw new Error('The session service returned an unexpected response.')
  }

  return { ...response.user, role: accountRole }
}

function getSessionErrorState(error) {
  if (error instanceof ApiError && error.status === 401) {
    return { status: 'unauthenticated' }
  }

  return {
    status: 'error',
    message:
      error instanceof ApiError && [404, 501].includes(error.status)
        ? 'Dashboard access is unavailable until the authentication service is connected.'
        : error instanceof Error &&
            error.message ===
              'The session service returned an unexpected response.'
          ? error.message
          : 'The session could not be verified. Access was not granted.',
  }
}

function RequireRole({ children, role }) {
  const location = useLocation()
  const mounted = useRef(false)
  const [sessionState, setSessionState] = useState({ status: 'loading' })

  const refreshSession = useCallback(async () => {
    try {
      const user = getSessionUser(await getCurrentSession())
      if (mounted.current) {
        setSessionState({ status: 'ready', user })
      }
      return user
    } catch (error) {
      if (mounted.current) {
        setSessionState(getSessionErrorState(error))
      }
      return null
    }
  }, [])

  useEffect(() => {
    let active = true
    mounted.current = true

    getCurrentSession()
      .then((response) => {
        const user = getSessionUser(response)
        if (active) {
          setSessionState({ status: 'ready', user })
        }
      })
      .catch((error) => {
        if (active) {
          setSessionState(getSessionErrorState(error))
        }
      })

    return () => {
      active = false
      mounted.current = false
    }
  }, [])

  if (sessionState.status === 'loading') {
    return (
      <main aria-live="polite" className="dashboard-gate">
        <p>Verifying your session…</p>
      </main>
    )
  }

  if (sessionState.status === 'unauthenticated') {
    return (
      <Navigate
        replace
        state={{ from: location }}
        to="/login"
      />
    )
  }

  if (sessionState.status === 'error') {
    return (
      <main className="dashboard-gate" role="alert">
        <h1>Dashboard unavailable.</h1>
        <p>{sessionState.message}</p>
        <Link className="form-link" to="/login">
          Return to sign in
        </Link>
      </main>
    )
  }

  if (!['active', 'pending'].includes(sessionState.user.status)) {
    const statusMessages = {
      pending: 'This account is pending review or verification.',
      rejected: 'This account application was not approved.',
      suspended: 'This account is suspended.',
      disabled: 'This account is disabled.',
    }

    return (
      <main className="dashboard-gate" role="alert">
        <h1>Account access unavailable.</h1>
        <p>
          {statusMessages[sessionState.user.status] ??
            'The account is not active.'}
        </p>
        <Link className="form-link" to="/login">
          Return to sign in
        </Link>
      </main>
    )
  }

  if (role && sessionState.user.role !== role) {
    return (
      <main className="dashboard-gate" role="alert">
        <h1>Access denied.</h1>
        <p>
          This account does not have access to the selected dashboard. Your
          permissions are determined by the authentication service.
        </p>
        <Link className="form-link" to="/login">
          Return to sign in
        </Link>
      </main>
    )
  }

  return (
    <AccountAccessContext.Provider
      value={{ refreshSession, user: sessionState.user }}
    >
      {children}
    </AccountAccessContext.Provider>
  )
}

export default RequireRole

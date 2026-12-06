import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import appleLogo from '../assets/auth/apple.svg'
import googleLogo from '../assets/auth/google.svg'
import microsoftLogo from '../assets/auth/microsoft.svg'
import zohoLogo from '../assets/auth/zoho.svg'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import { ACCOUNT_ROLES, getDashboardPath } from '../constants/accountRoles.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import {
  beginOAuth,
  getOAuthErrorMessage,
  getSignInErrorMessage,
  signInWithCredentials,
} from '../services/authService.js'

const providers = [
  { id: 'google', name: 'Google', logo: googleLogo },
  { id: 'microsoft', name: 'Microsoft', logo: microsoftLogo },
  { id: 'zoho', name: 'Zoho', logo: zohoLogo },
  { id: 'apple', name: 'Apple', logo: appleLogo },
]

function LoginPage() {
  usePageTitle('Sign in | Loop')

  const navigate = useNavigate()
  const [requestedRole, setRequestedRole] = useState('consumer')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [pendingAction, setPendingAction] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleEmailSignIn(event) {
    event.preventDefault()
    setErrorMessage('')
    setPendingAction('email')

    try {
      const response = await signInWithCredentials({
        identifier: identifier.trim(),
        password,
        requestedRole,
      })
      const actualRole = response?.user?.role
      const accountStatus = response?.user?.status
      const dashboardPath = getDashboardPath(actualRole)

      if (!['active', 'pending'].includes(accountStatus)) {
        const statusMessages = {
          rejected:
            'This account application was not approved. Contact LOOP support for help.',
          suspended: 'This account is suspended. Contact LOOP support for help.',
          disabled: 'This account is disabled. Contact LOOP support for help.',
        }
        setErrorMessage(
          statusMessages[accountStatus] ??
            'The authentication service did not confirm an active account.',
        )
        return
      }

      if (!dashboardPath || actualRole !== requestedRole) {
        setErrorMessage(
          'The selected account type could not be verified. No dashboard was opened.',
        )
        return
      }

      navigate(dashboardPath, { replace: true })
    } catch (error) {
      setErrorMessage(getSignInErrorMessage(error))
    } finally {
      setPendingAction('')
    }
  }

  async function handleOAuthSignIn(provider) {
    setErrorMessage('')
    setPendingAction(provider)

    try {
      await beginOAuth(provider, requestedRole)
    } catch (error) {
      setErrorMessage(getOAuthErrorMessage(error))
      setPendingAction('')
    }
  }

  return (
    <main className="login-page">
      <a className="skip-link" href="#login-form">
        Skip to sign in
      </a>

      <header className="login-header">
        <Link aria-label="Loop home" className="login-brand" to="/">
          LOOP
        </Link>
      </header>

      <section aria-labelledby="login-title" className="login-main">
        <div className="login-content">
          <h1 id="login-title">Welcome back.</h1>
          <p className="login-subtitle">
            Sign in with your account ID or registered email.
          </p>

          <form
            aria-busy={pendingAction === 'email'}
            className="login-form"
            id="login-form"
            onSubmit={handleEmailSignIn}
          >
            <FormField id="requested-role" label="Sign in as">
              <select
                autoComplete="off"
                id="requested-role"
                name="requestedRole"
                onChange={(event) => setRequestedRole(event.target.value)}
                required
                value={requestedRole}
              >
                {ACCOUNT_ROLES.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
              <span className="field-help">
                Your account permissions are assigned by LOOP, not by this
                selection.
              </span>
            </FormField>

            <FormField id="identifier" label="Account ID or email">
              <input
                autoComplete="username"
                id="identifier"
                name="identifier"
                onChange={(event) => setIdentifier(event.target.value)}
                required
                type="text"
                value={identifier}
              />
            </FormField>

            <FormField
              aside={
                <Link className="form-link" to="/forgot-password">
                  Forgot password?
                </Link>
              }
              id="password"
              label="Password"
            >
              <div className="password-input">
                <input
                  autoComplete="current-password"
                  id="password"
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  type="button"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" size={18} />
                  ) : (
                    <Eye aria-hidden="true" size={18} />
                  )}
                </button>
              </div>
            </FormField>

            <Button
              className="sign-in-button"
              disabled={Boolean(pendingAction)}
              type="submit"
            >
              {pendingAction === 'email' ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <div aria-hidden="true" className="login-divider">
            <span>OR</span>
          </div>

          <div aria-label="Sign in with a provider" className="provider-buttons">
            {providers.map((provider) => (
              <button
                aria-label={`Continue with ${provider.name}`}
                className="provider-button"
                disabled={Boolean(pendingAction)}
                key={provider.id}
                onClick={() => handleOAuthSignIn(provider.id)}
                title={`Continue with ${provider.name}`}
                type="button"
              >
                <img
                  alt=""
                  aria-hidden="true"
                  className={`provider-logo provider-logo-${provider.id}`}
                  src={provider.logo}
                />
              </button>
            ))}
          </div>

          {errorMessage && (
            <p className="login-error" role="alert">
              {errorMessage}
            </p>
          )}

          <p className="registration-prompt">
            New to LOOP?{' '}
            <Link className="form-link" to="/register?role=consumer">
              Create a consumer account
            </Link>
            <br />
            <Link className="form-link" to="/register?role=vendor">
              Apply as a vendor
            </Link>
            {' · '}
            <Link className="form-link" to="/register?role=recycler">
              Apply as a recycler
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default LoginPage

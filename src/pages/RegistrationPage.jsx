import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import {
  ACCOUNT_ROLES,
  getDashboardPath,
  normalizeAccountRole,
} from '../constants/accountRoles.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import {
  getRegistrationErrorMessage,
  registerConsumerAccount,
  submitRecyclerApplication,
  submitVendorApplication,
} from '../services/authService.js'
import { ApiError } from '../services/apiClient.js'

const initialForm = {
  fullName: '',
  email: '',
  mobileNumber: '',
  password: '',
  confirmPassword: '',
  termsAccepted: false,
  businessName: '',
  contactName: '',
  businessAddress: '',
  businessType: '',
  materialsAccepted: '',
  capabilities: '',
  verificationInformation: '',
}

function RegistrationPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [form, setForm] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [pending, setPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [completion, setCompletion] = useState(null)

  const rawRole = searchParams.get('role')
  const role = normalizeAccountRole(rawRole) ?? 'consumer'
  const unsupportedRole = Boolean(rawRole && !normalizeAccountRole(rawRole))
  const isProvisionedRole = role === 'manager' || role === 'admin'
  const isApplication = role === 'vendor' || role === 'recycler'

  usePageTitle('Create an account | Loop')

  function updateField(event) {
    const { checked, name, type, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function changeRole(event) {
    setCompletion(null)
    setErrorMessage('')
    setSearchParams({ role: event.target.value }, { replace: true })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setCompletion(null)

    if (role === 'consumer' && form.password !== form.confirmPassword) {
      setErrorMessage('The password and confirmation do not match.')
      return
    }

    if (isApplication && form.password !== form.confirmPassword) {
      setErrorMessage('The password and confirmation do not match.')
      return
    }

    setPending(true)

    try {
      if (role === 'consumer') {
        const response = await registerConsumerAccount({
          fullName: form.fullName.trim(),
          email: form.email.trim().toLowerCase(),
          mobileNumber: form.mobileNumber.trim(),
          password: form.password,
          termsAccepted: form.termsAccepted,
        })
        const account = response?.account

        if (
          typeof account?.accountId !== 'string' ||
          account.role !== 'consumer' ||
          !['active', 'pending'].includes(account.status)
        ) {
          throw new Error(
            'The registration service did not confirm a Consumer account ID, role, and status.',
          )
        }

        setCompletion({
          type: 'consumer',
          accountId: account.accountId,
          status: account.status,
        })
        return
      }

      const application = {
        businessName: form.businessName.trim(),
        contactName: form.contactName.trim(),
        email: form.email.trim().toLowerCase(),
        mobileNumber: form.mobileNumber.trim(),
        businessAddress: form.businessAddress.trim(),
        verificationInformation: form.verificationInformation.trim(),
        password: form.password,
        termsAccepted: form.termsAccepted,
      }
      const response =
        role === 'vendor'
          ? await submitVendorApplication({
              ...application,
              businessType: form.businessType.trim(),
            })
          : await submitRecyclerApplication({
              ...application,
              materialsAccepted: form.materialsAccepted.trim(),
              capabilities: form.capabilities.trim(),
            })

      const account = response?.account
      if (
        typeof account?.accountId !== 'string' ||
        account.role !== role ||
        !['active', 'pending'].includes(account.status) ||
        response?.application?.status !== 'pending' ||
        typeof response.application.applicationId !== 'string'
      ) {
        throw new Error(
          'The onboarding service did not confirm an account and pending application.',
        )
      }

      setCompletion({
        type: role,
        accountId: account.accountId,
        status: account.status,
        applicationId: response.application.applicationId,
        applicationStatus: response.application.status,
      })
    } catch (error) {
      setErrorMessage(
        error instanceof ApiError ||
          error instanceof TypeError ||
          error instanceof SyntaxError
          ? getRegistrationErrorMessage(error, isApplication)
          : error instanceof Error
            ? error.message
            : getRegistrationErrorMessage(error, isApplication),
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="registration-page">
      <header className="registration-header">
        <Link aria-label="Loop home" className="login-brand" to="/">
          LOOP
        </Link>
        <p>
          Already registered? <Link className="form-link" to="/login">Sign in</Link>
        </p>
      </header>

      <section
        aria-labelledby="registration-title"
        className="registration-content"
      >
        <p className="eyebrow">Join LOOP</p>
        <h1 id="registration-title">Create an account.</h1>
        <p className="registration-intro">
          {isApplication
            ? 'Create your account now. You can finish your business profile later; operational access requires a complete profile and Admin approval.'
            : isProvisionedRole
              ? 'Manager and Admin accounts must be created by an authorized Admin.'
              : 'Create your account now and finish any remaining mandatory profile details from your dashboard.'}
        </p>

        <FormField id="registration-role" label="I want to join as">
          <select
            autoComplete="off"
            id="registration-role"
            name="role"
            onChange={changeRole}
            value={role}
          >
            {ACCOUNT_ROLES.map((accountRole) => (
              <option key={accountRole.value} value={accountRole.value}>
                {accountRole.label}
              </option>
            ))}
          </select>
        </FormField>

        {unsupportedRole && (
          <p className="registration-notice" role="alert">
            That account type is not available. Choose one of the listed types.
          </p>
        )}

        {!unsupportedRole && isProvisionedRole && (
          <div className="registration-notice" role="status">
            <h2>{role === 'manager' ? 'Manager' : 'Admin'} accounts are not open for public registration.</h2>
            <p>
              An authorized Admin must provision this account. Selecting this
              type does not grant access.
            </p>
          </div>
        )}

        {!unsupportedRole && completion && (
          <div aria-live="polite" className="registration-success" role="status">
            {completion.type === 'consumer' ? (
              <>
                <h2>Your LOOP account has been created.</h2>
                <p>
                  {completion.status === 'active'
                    ? 'Your account is active. Your dashboard is available in read-only mode until your mandatory profile details are complete.'
                    : 'Your account is pending verification. You can review your profile in read-only mode while following the instructions sent to your email.'}
                </p>
                <p className="account-id">
                  Your Consumer ID: <strong>{completion.accountId}</strong>
                </p>
                <Link
                  className="button button-primary"
                  to={getDashboardPath(completion.type)}
                >
                  Continue to your Consumer dashboard
                </Link>
              </>
            ) : (
              <>
                <h2>Your LOOP {completion.type} account is ready.</h2>
                <p>
                  Your account ID: <strong>{completion.accountId}</strong>
                </p>
                <p>
                  Application reference:{' '}
                  <strong>{completion.applicationId}</strong>
                </p>
                <p>
                  Your application is pending Admin review. Your dashboard
                  remains read-only until your mandatory business profile is
                  complete and approval is granted.
                </p>
                <Link
                  className="button button-primary"
                  to={getDashboardPath(completion.type)}
                >
                  Continue to your {completion.type} dashboard
                </Link>
              </>
            )}
          </div>
        )}

        {!unsupportedRole && !isProvisionedRole && !completion && (
          <form
            aria-busy={pending}
            className="registration-form"
            onSubmit={handleSubmit}
          >
            {role === 'consumer' ? (
              <>
                <FormField id="full-name" label="Full name">
                  <input
                    autoComplete="name"
                    id="full-name"
                    name="fullName"
                    onChange={updateField}
                    value={form.fullName}
                  />
                  <span className="field-help">
                    You can finish your profile after creating your account.
                  </span>
                </FormField>
                <FormField id="email" label="Email address">
                  <input
                    autoComplete="email"
                    id="email"
                    name="email"
                    onChange={updateField}
                    required
                    type="email"
                    value={form.email}
                  />
                </FormField>
                <FormField id="mobile-number" label="Mobile number">
                  <input
                    autoComplete="tel"
                    id="mobile-number"
                    name="mobileNumber"
                    onChange={updateField}
                    type="tel"
                    value={form.mobileNumber}
                  />
                  <span className="field-help">
                    You can add this detail later from your profile.
                  </span>
                </FormField>
                <FormField id="consumer-password" label="Password">
                  <div className="password-input">
                    <input
                      autoComplete="new-password"
                      id="consumer-password"
                      minLength={12}
                      name="password"
                      onChange={updateField}
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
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
                  <span className="field-help">Use at least 12 characters.</span>
                </FormField>
                <FormField id="confirm-password" label="Confirm password">
                  <input
                    autoComplete="new-password"
                    id="confirm-password"
                    minLength={12}
                    name="confirmPassword"
                    onChange={updateField}
                    required
                    type="password"
                    value={form.confirmPassword}
                  />
                </FormField>
                <label className="terms-control">
                  <input
                    checked={form.termsAccepted}
                    name="termsAccepted"
                    onChange={updateField}
                    required
                    type="checkbox"
                  />
                  <span>I agree to the LOOP terms and conditions.</span>
                </label>
              </>
            ) : (
              <>
                <FormField
                  id="business-name"
                  label={
                    role === 'vendor'
                      ? 'Business or vendor name'
                      : 'Recycler business name'
                  }
                >
                  <input
                    autoComplete="organization"
                    id="business-name"
                    name="businessName"
                    onChange={updateField}
                    value={form.businessName}
                  />
                </FormField>
                <FormField id="contact-name" label="Contact person’s name">
                  <input
                    autoComplete="name"
                    id="contact-name"
                    name="contactName"
                    onChange={updateField}
                    value={form.contactName}
                  />
                </FormField>
                <FormField id="email" label="Email address">
                  <input
                    autoComplete="email"
                    id="email"
                    name="email"
                    onChange={updateField}
                    required
                    type="email"
                    value={form.email}
                  />
                </FormField>
                <FormField id="mobile-number" label="Mobile number">
                  <input
                    autoComplete="tel"
                    id="mobile-number"
                    name="mobileNumber"
                    onChange={updateField}
                    type="tel"
                    value={form.mobileNumber}
                  />
                </FormField>
                <FormField id="business-address" label="Business address">
                  <textarea
                    autoComplete="street-address"
                    id="business-address"
                    name="businessAddress"
                    onChange={updateField}
                    rows={3}
                    value={form.businessAddress}
                  />
                </FormField>
                {role === 'vendor' ? (
                  <FormField id="business-type" label="Business type">
                    <input
                      id="business-type"
                      name="businessType"
                      onChange={updateField}
                      value={form.businessType}
                    />
                  </FormField>
                ) : (
                  <>
                    <FormField
                      id="materials-accepted"
                      label="Materials accepted"
                    >
                      <textarea
                        id="materials-accepted"
                        name="materialsAccepted"
                        onChange={updateField}
                        rows={3}
                        value={form.materialsAccepted}
                      />
                    </FormField>
                    <FormField
                      id="capabilities"
                      label="Processing or recycling capabilities"
                    >
                      <textarea
                        id="capabilities"
                        name="capabilities"
                        onChange={updateField}
                        rows={3}
                        value={form.capabilities}
                      />
                    </FormField>
                  </>
                )}
                <FormField
                  id="verification-information"
                  label="Verification information"
                >
                  <textarea
                    id="verification-information"
                    name="verificationInformation"
                    onChange={updateField}
                    rows={3}
                    value={form.verificationInformation}
                  />
                  <span className="field-help">
                    Provide relevant registration or verification details. Do
                    not include passwords or payment information.
                  </span>
                </FormField>
                <FormField id="application-password" label="Password">
                  <div className="password-input">
                    <input
                      autoComplete="new-password"
                      id="application-password"
                      minLength={12}
                      name="password"
                      onChange={updateField}
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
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
                  <span className="field-help">Use at least 12 characters.</span>
                </FormField>
                <FormField id="application-confirm-password" label="Confirm password">
                  <input
                    autoComplete="new-password"
                    id="application-confirm-password"
                    minLength={12}
                    name="confirmPassword"
                    onChange={updateField}
                    required
                    type="password"
                    value={form.confirmPassword}
                  />
                </FormField>
                <label className="terms-control">
                  <input
                    checked={form.termsAccepted}
                    name="termsAccepted"
                    onChange={updateField}
                    required
                    type="checkbox"
                  />
                  <span>I agree to the LOOP terms and conditions.</span>
                </label>
                <p className="registration-help">
                  Profile and application details can be completed later.
                  Approval is required before Vendor or Recycler actions are
                  unlocked.
                </p>
              </>
            )}

            {errorMessage && (
              <p className="login-error" role="alert">
                {errorMessage}
              </p>
            )}

            <Button
              className="registration-submit"
              disabled={pending}
              type="submit"
            >
              {pending
                ? isApplication
                  ? 'Submitting application…'
                  : 'Creating account…'
                : isApplication
                  ? 'Submit application'
                  : 'Create consumer account'}
            </Button>
          </form>
        )}
      </section>
    </main>
  )
}

export default RegistrationPage

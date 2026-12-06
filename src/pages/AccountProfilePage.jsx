import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AccountNavigation from '../components/AccountNavigation.jsx'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import ProfileAccessSummary from '../components/ProfileAccessSummary.jsx'
import RequireRole from '../components/RequireRole.jsx'
import { useAccountAccess } from '../context/AccountAccessContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import {
  getAccountProfile,
  getProfileErrorMessage,
  updateAccountProfile,
} from '../services/authService.js'

function isProfileResponse(profile) {
  return (
    profile &&
    Array.isArray(profile.fields) &&
    profile.fields.every(
      (field) =>
        field &&
        typeof field.name === 'string' &&
        typeof field.label === 'string',
    )
  )
}

function getProfileValues(profile) {
  return Object.fromEntries(
    profile.fields.map((field) => [field.name, String(field.value ?? '')]),
  )
}

function getFieldId(name) {
  return `profile-${name.replace(/[^a-zA-Z0-9_-]/g, '-')}`
}

function getOptions(options) {
  if (!Array.isArray(options)) {
    return []
  }

  return options
    .map((option) =>
      typeof option === 'string'
        ? { value: option, label: option }
        : option,
    )
    .filter(
      (option) =>
        option &&
        typeof option.value === 'string' &&
        typeof option.label === 'string',
    )
}

function ProfileEditor() {
  const { refreshSession, user } = useAccountAccess()
  const [profile, setProfile] = useState(null)
  const [values, setValues] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let active = true

    getAccountProfile()
      .then((response) => {
        if (!isProfileResponse(response?.profile)) {
          throw new Error('The profile service returned an unexpected response.')
        }

        if (active) {
          setProfile(response.profile)
          setValues(getProfileValues(response.profile))
        }
      })
      .catch((error) => {
        if (active) {
          setErrorMessage(getProfileErrorMessage(error))
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [reloadCount, user.accountId])

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setSuccessMessage('')
  }

  function retryProfileLoad() {
    setLoading(true)
    setErrorMessage('')
    setReloadCount((count) => count + 1)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    setSaving(true)

    try {
      const editableFields = profile.fields
        .filter((field) => field.editable !== false)
        .reduce((fields, field) => {
          fields[field.name] = values[field.name] ?? ''
          return fields
        }, {})
      const response = await updateAccountProfile(editableFields)

      if (!isProfileResponse(response?.profile)) {
        throw new Error('The profile service did not confirm the saved profile.')
      }

      setProfile(response.profile)
      setValues(getProfileValues(response.profile))

      const refreshedUser = await refreshSession()
      if (!refreshedUser) {
        setErrorMessage(
          'Your profile was saved, but LOOP could not refresh your access status. Please sign in again to verify permissions.',
        )
        return
      }

      setSuccessMessage(
        'Profile changes saved. Your access requirements have been rechecked.',
      )
    } catch (error) {
      setErrorMessage(getProfileErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <ProfileAccessSummary user={user} />

      <section aria-labelledby="profile-form-title" className="account-section">
        <div className="account-section-heading">
          <div>
            <p className="eyebrow">Your information</p>
            <h2 id="profile-form-title">Profile details</h2>
          </div>
          <p>Save what you have now and return to the remaining details later.</p>
        </div>

        {loading ? (
          <p aria-live="polite">Loading your profile…</p>
        ) : errorMessage && !profile ? (
          <div className="account-message" role="alert">
            <p>{errorMessage}</p>
            <Button
              onClick={retryProfileLoad}
              variant="secondary"
            >
              Try again
            </Button>
          </div>
        ) : (
          <form
            aria-busy={saving}
            className="profile-form"
            onSubmit={handleSubmit}
          >
            <p className="profile-form-help">
              Fields marked “Required” are used to calculate profile
              completion. You can still save this form while any are blank.
            </p>
            {profile.fields.map((field) => {
              const id = getFieldId(field.name)
              const label = field.required
                ? `${field.label} (Required)`
                : field.label
              const editable = field.editable !== false
              const commonProps = {
                id,
                name: field.name,
                onChange: updateField,
                value: values[field.name] ?? '',
              }

              return (
                <FormField id={id} key={field.name} label={label}>
                  {field.type === 'textarea' ? (
                    <textarea
                      {...commonProps}
                      readOnly={!editable}
                      rows={4}
                    />
                  ) : field.type === 'select' && getOptions(field.options).length ? (
                    <select {...commonProps} disabled={!editable}>
                      <option value="">Select an option</option>
                      {getOptions(field.options).map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      {...commonProps}
                      readOnly={!editable}
                      type={
                        ['email', 'tel', 'url', 'date', 'number'].includes(
                          field.type,
                        )
                          ? field.type
                          : 'text'
                      }
                    />
                  )}
                  {field.editable === false && (
                    <span className="field-help">
                      This detail can’t be changed here.
                    </span>
                  )}
                </FormField>
              )
            })}

            {errorMessage && (
              <p className="login-error" role="alert">
                {errorMessage}
              </p>
            )}
            {successMessage && (
              <p className="profile-save-success" role="status">
                {successMessage}
              </p>
            )}

            <div className="profile-form-actions">
              <Button disabled={saving} type="submit">
                {saving ? 'Saving profile…' : 'Save progress'}
              </Button>
              <Link className="form-link" to="/settings">
                Account settings
              </Link>
            </div>
          </form>
        )}
      </section>
    </>
  )
}

function AccountProfilePage() {
  usePageTitle('Your profile | Loop')

  return (
    <RequireRole>
      <ProfilePageContent />
    </RequireRole>
  )
}

function ProfilePageContent() {
  const { user } = useAccountAccess()

  return (
    <main className="account-page">
      <AccountNavigation user={user} />
      <div className="account-page-content">
        <p className="eyebrow">Account profile</p>
        <h1>Your profile</h1>
        <p className="account-page-intro">
          Your progress is saved to your LOOP account. You can complete required
          details over more than one visit.
        </p>
        <ProfileEditor />
      </div>
    </main>
  )
}

export default AccountProfilePage

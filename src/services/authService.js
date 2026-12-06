import { ApiError, apiRequest } from './apiClient.js'

const OAUTH_PROVIDERS = ['google', 'microsoft', 'zoho', 'apple']
const OAUTH_AUTHORIZATION_HOSTS = {
  google: ['accounts.google.com'],
  microsoft: ['login.microsoftonline.com'],
  zoho: [
    'accounts.zoho.com',
    'accounts.zoho.eu',
    'accounts.zoho.in',
    'accounts.zoho.com.au',
    'accounts.zoho.jp',
    'accounts.zoho.com.cn',
    'accounts.zoho.sa',
    'accounts.zoho.com.sg',
    'accounts.zoho.kr',
    'accounts.zoho.ca',
  ],
  apple: ['appleid.apple.com'],
}

const OAUTH_ERROR_MESSAGES = {
  ACCESS_DENIED: 'Sign-in was cancelled or not approved. You can try again.',
  ACCOUNT_LINK_REQUIRED:
    'This provider identity is not linked to an existing LOOP account. Sign in with your current account first to link it.',
  ACCOUNT_DISABLED: 'This account is disabled. Contact LOOP support for help.',
  ACCOUNT_PENDING:
    'This account is awaiting review or verification. Check your email for next steps.',
  ACCOUNT_REJECTED:
    'This account application was not approved. Contact LOOP support for help.',
  ACCOUNT_SUSPENDED:
    'This account is suspended. Contact LOOP support for help.',
  CONSUMER_REGISTRATION_REQUIRED:
    'This provider identity is not linked to a LOOP Consumer account yet.',
  EMAIL_UNAVAILABLE:
    'The provider did not share an email address. Use another sign-in method or contact LOOP support.',
  INVALID_CODE: 'The provider authorization expired or was invalid. Start again.',
  IDENTITY_ALREADY_LINKED:
    'This provider identity is already linked to another LOOP account.',
  INVALID_AUTHORIZATION_CODE:
    'The provider authorization expired or was invalid. Start again.',
  INVALID_NONCE: 'The sign-in response could not be verified. Start again.',
  INVALID_STATE:
    'The sign-in request could not be verified. Start again.',
  MISSING_EMAIL:
    'The provider did not share an email address. Use another sign-in method or contact LOOP support.',
  OAUTH_CANCELLED: 'Sign-in was cancelled. You can try again.',
  OAUTH_NONCE_INVALID: 'The sign-in response could not be verified. Start again.',
  OAUTH_PROVIDER_DISABLED:
    'This provider is not configured for LOOP yet. No sign-in was completed.',
  OAUTH_STATE_EXPIRED:
    'The sign-in request expired. Start again.',
  OAUTH_STATE_MISMATCH:
    'The sign-in request could not be verified. Start again.',
  PROVIDER_NOT_CONFIGURED:
    'This provider is not configured for LOOP yet. No sign-in was completed.',
  PROVIDER_DISABLED:
    'This provider is not configured for LOOP yet. No sign-in was completed.',
  PROVIDER_REJECTED:
    'The provider could not complete sign-in. Try again or use another method.',
  RECYCLER_ONBOARDING_REQUIRED:
    'Recycler access requires an approved LOOP onboarding application.',
  ROLE_MISMATCH:
    'The selected account type does not match this LOOP account.',
  VENDOR_ONBOARDING_REQUIRED:
    'Vendor access requires an approved LOOP onboarding application.',
  USER_CANCELLED_AUTHORIZE: 'Sign-in was cancelled. You can try again.',
}

async function signInWithCredentials({ identifier, password, requestedRole }) {
  return apiRequest('/auth/login', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ identifier, password, requestedRole }),
  })
}

async function getCurrentSession() {
  return apiRequest('/auth/session', {
    method: 'GET',
    credentials: 'include',
  })
}

async function getAccountProfile() {
  return apiRequest('/auth/profile', {
    method: 'GET',
    credentials: 'include',
    cache: 'no-store',
  })
}

async function updateAccountProfile(fields) {
  return apiRequest('/auth/profile', {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ fields }),
  })
}

async function registerConsumerAccount(account) {
  return apiRequest('/auth/register/consumer', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(account),
  })
}

async function submitVendorApplication(application) {
  return apiRequest('/onboarding/vendor-applications', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(application),
  })
}

async function submitRecyclerApplication(application) {
  return apiRequest('/onboarding/recycler-applications', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(application),
  })
}

function redirectToOAuthAuthorization(response, provider) {
  if (typeof response?.authorizationUrl !== 'string') {
    throw new Error('The sign-in service did not return an authorization URL.')
  }

  let authorizationUrl
  try {
    authorizationUrl = new URL(response.authorizationUrl)
  } catch {
    throw new Error('The sign-in service returned an invalid authorization URL.')
  }

  if (
    authorizationUrl.protocol !== 'https:' ||
    !OAUTH_AUTHORIZATION_HOSTS[provider].includes(authorizationUrl.hostname)
  ) {
    throw new Error('The sign-in service returned an untrusted authorization URL.')
  }

  window.location.assign(authorizationUrl.toString())
}

async function beginOAuth(provider, requestedRole) {
  if (!OAUTH_PROVIDERS.includes(provider)) {
    throw new Error('Unsupported sign-in provider.')
  }

  const query = new URLSearchParams({ requestedRole })
  const response = await apiRequest(
    `/auth/oauth/${provider}/start?${query.toString()}`,
    {
      method: 'GET',
      credentials: 'include',
      cache: 'no-store',
    },
  )

  redirectToOAuthAuthorization(response, provider)
}

async function beginOAuthLink(provider) {
  if (!OAUTH_PROVIDERS.includes(provider)) {
    throw new Error('Unsupported sign-in provider.')
  }

  const response = await apiRequest(`/auth/oauth/link/${provider}`, {
    method: 'POST',
    credentials: 'include',
    cache: 'no-store',
  })

  redirectToOAuthAuthorization(response, provider)
}

async function unlinkOAuthProvider(provider) {
  if (!OAUTH_PROVIDERS.includes(provider)) {
    throw new Error('Unsupported sign-in provider.')
  }

  return apiRequest(`/auth/oauth/link/${provider}`, {
    method: 'DELETE',
    credentials: 'include',
  })
}

function getOAuthErrorMessage(errorOrCode) {
  const code =
    errorOrCode instanceof ApiError
      ? errorOrCode.code
      : typeof errorOrCode === 'string'
        ? errorOrCode
        : undefined
  const normalizedCode = code?.replace(/-/g, '_').toUpperCase()

  if (normalizedCode && OAUTH_ERROR_MESSAGES[normalizedCode]) {
    return OAUTH_ERROR_MESSAGES[normalizedCode]
  }

  if (errorOrCode instanceof ApiError) {
    if (errorOrCode.status === 401) {
      return 'No active LOOP session was found. Sign in and try again.'
    }

    if (errorOrCode.status === 404 || errorOrCode.status === 501) {
      return 'Social sign-in is not connected yet. No sign-in was completed.'
    }

    if (errorOrCode.status === 429) {
      return 'Too many sign-in attempts. Wait a little before trying again.'
    }
  }

  if (errorOrCode instanceof TypeError) {
    return 'The authentication service could not be reached. No sign-in was completed.'
  }

  return 'Social sign-in could not be completed. Try again or use another sign-in method.'
}

function getSignInErrorMessage(error) {
  if (error instanceof ApiError) {
    const statusMessages = {
      ACCOUNT_PENDING:
        'This account is awaiting review or verification. Check your email for next steps.',
      ACCOUNT_REJECTED:
        'This account application was not approved. Contact LOOP support for help.',
      ACCOUNT_SUSPENDED:
        'This account is suspended. Contact LOOP support for help.',
      ACCOUNT_DISABLED:
        'This account is disabled. Contact LOOP support for help.',
      ROLE_MISMATCH:
        'The selected account type does not match this account.',
      INVALID_CREDENTIALS:
        'The account ID or email and password could not be verified.',
    }

    if (error.code && statusMessages[error.code]) {
      return statusMessages[error.code]
    }

    if (error.status === 401) {
      return 'The account ID or email and password could not be verified.'
    }

    if (error.status === 404 || error.status === 501) {
      return 'The authentication service is not connected yet. No sign-in was completed.'
    }

    if (error.status === 429) {
      return 'Too many sign-in attempts. Wait a little before trying again.'
    }
  }

  if (error instanceof TypeError) {
    return 'The authentication service could not be reached. No sign-in was completed.'
  }

  if (error instanceof SyntaxError) {
    return 'The authentication service returned an unexpected response. No sign-in was completed.'
  }

  return 'Sign-in could not be completed. Please try again.'
}

function getRegistrationErrorMessage(error, isApplication) {
  const action = isApplication ? 'application' : 'account'

  if (error instanceof ApiError) {
    if (error.status === 404 || error.status === 501) {
      return `Account services are not connected yet. No ${action} was submitted.`
    }

    if (error.status === 429) {
      return 'Too many requests. Wait a little before trying again.'
    }
  }

  if (error instanceof TypeError) {
    return `Account services could not be reached. No ${action} was submitted.`
  }

  if (error instanceof SyntaxError) {
    return `Account services returned an unexpected response. No ${action} was submitted.`
  }

  return `The ${action} could not be submitted. Please try again.`
}

function getProfileErrorMessage(error) {
  if (error instanceof ApiError) {
    if (error.code === 'PROFILE_VALIDATION_FAILED') {
      return 'Some profile details could not be saved. Review the fields and try again.'
    }

    if (error.status === 404 || error.status === 501) {
      return 'Profile services are not connected yet. No profile changes were saved.'
    }

    if (error.status === 429) {
      return 'Too many profile updates. Wait a little before trying again.'
    }
  }

  if (error instanceof TypeError) {
    return 'Profile services could not be reached. No profile changes were confirmed.'
  }

  if (error instanceof SyntaxError) {
    return 'Profile services returned an unexpected response. No profile changes were confirmed.'
  }

  return 'The profile could not be loaded or saved. Please try again.'
}

export {
  beginOAuthLink,
  beginOAuth,
  getAccountProfile,
  getCurrentSession,
  getOAuthErrorMessage,
  getProfileErrorMessage,
  getRegistrationErrorMessage,
  getSignInErrorMessage,
  registerConsumerAccount,
  signInWithCredentials,
  submitRecyclerApplication,
  submitVendorApplication,
  updateAccountProfile,
  unlinkOAuthProvider,
}

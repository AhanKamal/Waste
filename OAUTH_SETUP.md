# LOOP Social Authentication Setup

## Status and boundaries

This repository currently has a React/Vite frontend but no FastAPI backend,
database, migrations, or configured OAuth applications. The frontend integration
requests a provider authorization URL and handles the backend callback result,
but no provider can authenticate a user until those backend endpoints and
provider credentials are configured and tested.

The provider values in `.env.example` are placeholders. Keep client secrets,
Apple private keys, token-exchange code, PKCE verifiers, and provider tokens on
the backend. Never prefix a secret with `VITE_`, place one in browser code, or
commit a real `.env` file.

## Required server-mediated flow

1. The frontend calls
   `GET /auth/oauth/{provider}/start?requestedRole={role}` and redirects to the
   returned `authorizationUrl`. The role is an untrusted request context only.
2. The backend creates a short-lived authorization transaction containing
   cryptographically random `state`, OIDC `nonce` where applicable, the
   requested role, and a PKCE verifier when the provider supports it. Keep the
   transaction server-side or in a protected, HttpOnly cookie. Do not expose a
   client secret or PKCE verifier to the browser.
3. The provider redirects to its registered backend callback:
   `/auth/oauth/{provider}/callback`. Google, Microsoft, and Zoho normally use
   a query response. Apple web authorization can post form data to the
   callback, so the FastAPI callback must accept the response mode configured
   for Apple. Include the API mount prefix when registering the full callback
   URL (for example, `/api/auth/oauth/{provider}/callback` if the API is
   mounted at `/api`).
4. The backend validates the transaction state, nonce, issuer, signature,
   audience, expiry, and authorization code/PKCE exchange. Use a maintained
   provider library and provider discovery/JWKS metadata where supported.
5. Identify external identities by a stable provider subject (and issuer),
   stored under a unique `(provider, issuer, subject)` constraint. Email is
   profile data, not an identity key. Do not automatically link an external
   identity to a LOOP account just because the email strings match.
6. Preserve the LOOP account's server-assigned role and status. An unlinked
   first-time identity must enter the appropriate backend onboarding flow.
   Consumers may create a Consumer account; Vendor/Recycler signup may create a
   restricted onboarding account with a separate pending application. Neither
   flow grants operations before its required profile and approval checks.
   Managers and Admins must already be provisioned by an authorized Admin.
   Compare `requestedRole` with the account's actual role and reject a mismatch
   with `ROLE_MISMATCH`; never promote an account based on `requestedRole`.
7. After successful validation, the backend issues its own revocable session
   using an HttpOnly, Secure, SameSite cookie and redirects to the fixed
   frontend route `/auth/callback`. Do not put authorization codes, ID tokens,
   access tokens, session tokens, or arbitrary `returnTo` URLs in that redirect.
   On failure, redirect only with a documented, allowlisted error code.
8. The frontend callback reads the authenticated session from
   `GET /auth/session` and routes by the returned LOOP role. Incomplete profile
   or approval states may enter the dashboard read-only; provider sign-in never
   grants operational permissions. Backend authorization remains mandatory
   for every protected API request.

For account linking, require an authenticated active session and a recent
verification of the existing LOOP account. Verify the new provider identity
through its callback before linking it. Reject identities already linked to a
different account. Unlinking must not remove the last usable sign-in method
without a recovery path. The frontend service includes link/unlink request
integration points; an account-settings UI and those backend endpoints do not
exist yet.

## Environment variables

Copy the placeholder values from `.env.example` into the backend's local
environment or secret manager. Set only `VITE_API_BASE_URL` in the frontend
environment. For local Vite development, it should point to the running API,
for example `http://localhost:8000/api`; configure credentialed CORS for the
exact Vite origin. Use separate credentials and callback URLs for development,
staging, and production.

| Variable | Used by | Notes |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Frontend | API base URL only; it is not a provider secret. |
| `OAUTH_FRONTEND_CALLBACK_URL` | Backend | Fixed frontend callback route, such as `http://localhost:5173/auth/callback`. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI` | Backend | Google web OAuth client and exact backend callback URL. |
| `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET`, `MICROSOFT_TENANT_ID`, `MICROSOFT_REDIRECT_URI` | Backend | Entra app registration; choose tenant/account audience deliberately. |
| `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_ACCOUNTS_BASE_URL`, `ZOHO_REDIRECT_URI` | Backend | Use the account server/data center for the Zoho application and user. |
| `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY`, `APPLE_REDIRECT_URI` | Backend | Service ID, team/key identifiers, and a private key used only server-side. |

`*_REDIRECT_URI` values are the provider-to-backend callback URLs, not the
frontend `/auth/callback`. Register each callback exactly as configured,
including scheme, host, port, path, and trailing-slash behavior.

## Google

1. Create or choose a project in the
   [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Configure the OAuth consent screen/branding and test-user access as needed.
3. Create an OAuth client of type **Web application**. Register
   `GOOGLE_REDIRECT_URI` under **Authorized redirect URIs**.
4. Store the generated client ID and secret in the backend environment.
5. Request only the OIDC scopes needed for sign-in (`openid`, `email`, and
   `profile`). Use Authorization Code Flow with PKCE, `state`, and `nonce`.
   Validate the ID token's signature, issuer, audience, expiry, nonce, and
   `email_verified` claim. Use `sub` as the external subject.

Official references:
[OpenID Connect for Google](https://developers.google.com/identity/openid-connect/openid-connect),
[Google Identity branding](https://developers.google.com/identity/branding-guidelines).

## Microsoft Entra ID

1. In the [Microsoft Entra admin center](https://entra.microsoft.com/), create
   an **App registration**. Select the intended supported account types rather
   than assuming a tenant audience.
2. Add the exact `MICROSOFT_REDIRECT_URI` as a **Web** redirect URI for this
   confidential, server-mediated flow. Do not put a client secret in a SPA
   registration or frontend environment.
3. Create a client secret or certificate and store it only on the backend.
   Set `MICROSOFT_TENANT_ID` to the chosen tenant ID or documented authority
   (`common`/`organizations` only when that audience is intended).
4. Request the required OIDC scopes (`openid`, `profile`, and `email` only if
   needed). Use Authorization Code Flow with PKCE, state, and nonce. Validate
   the tenant/issuer and token audience as well as signature and expiry. Use
   the stable OIDC subject with its issuer as the external identity key; do not
   use email as the key.

Official references:
[Authorization Code Flow and PKCE](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow),
[Microsoft OIDC protocol](https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc).

## Zoho

1. Open the [Zoho API Console](https://api-console.zoho.com/) and create a
   **Server-based Application**. Add the exact `ZOHO_REDIRECT_URI`.
2. Store the resulting client ID and secret in the backend environment. Set
   `ZOHO_ACCOUNTS_BASE_URL` to the correct Zoho data-center account server; do
   not assume every Zoho account is in `.com`.
3. Use the server-based Authorization Code Flow and the minimum profile scope
   needed for sign-in (Zoho documents `AaaServer.profile.Read`). PKCE is
   recommended for server-based apps where supported. Zoho authorization codes
   are short-lived and single-use; exchange them on the backend.
4. Retrieve the authenticated Zoho profile from the provider's documented
   account/profile API and use its stable Zoho user identifier (ZUID) as the
   external subject. Do not treat email as the provider identity key. Handle
   the data-center information returned during authorization when exchanging
   the code and retrieving the profile.
5. Zoho's server-app documentation describes OAuth 2.0 and profile access; do
   not assume an OIDC ID token is available unless the configured Zoho product
   and current provider documentation explicitly support it.

Official references:
[Zoho server-based OAuth apps](https://www.zoho.com/developer/oauth/web-server-apps/overview.html),
[Authorization code](https://www.zoho.com/accounts/protocol/oauth/web-apps/authorization.html),
[Zoho OAuth setup](https://www.zoho.com/accounts/protocol/oauth-setup.html).

## Sign in with Apple

1. In the [Apple Developer account](https://developer.apple.com/account/),
   create/configure a **Services ID** for the web sign-in client and enable
   **Sign in with Apple** for the required primary App ID.
2. Configure the verified domain and return URL for the Services ID. Set
   `APPLE_CLIENT_ID` to that Services ID, not an invented value.
3. Create a Sign in with Apple key and store its Team ID, Key ID, and private
   key in the backend secret manager. The backend creates the provider
   `client_secret` JWT using Apple's required signing algorithm and expiry.
4. Configure the registered callback to use Apple's supported web response
   mode and accept its POST form response. Validate state, nonce, code, and
   identity token server-side. Persist the first authorization's name/email
   data when present; Apple may not return the `user` object again. Use the
   stable `sub`, not a public or private-relay email, as the external identity.
5. Apple's web setup requires a domain name for the redirect host; `localhost`
   and IP addresses are not accepted. Use a controlled HTTPS development
   domain/tunnel for local end-to-end testing and register it in Apple's
   configuration. Do not claim Apple is locally testable with the placeholder
   URI in `.env.example`.

Official references:
[Configure Sign in with Apple for the web](https://developer.apple.com/documentation/signinwithapple/configuring-your-webpage-for-sign-in-with-apple),
[Apple token validation](https://developer.apple.com/documentation/signinwithapplerestapi/generate-and-validate-tokens),
[Register a Services ID](https://developer.apple.com/help/account/identifiers/register-a-services-id).

## Local and production test checklist

There is no backend in this repository yet, so the following are setup steps,
not evidence of a working provider:

1. Implement and run the FastAPI service on the configured API URL. Configure
   credentialed CORS for the frontend origin and the cookie/session attributes
   for the deployment topology.
2. Add credentials and exact callback URLs to the backend's untracked
   environment. Never put secrets in `VITE_*` variables or the built JS.
3. Register separate local/staging/production callback URLs at each provider.
   Apple local testing requires a real HTTPS domain, not `localhost`.
4. Test each provider separately using an account authorized for the
   provider's test/consent configuration. Verify redirect, state/nonce,
   PKCE/code exchange, token/profile validation, stable subject mapping,
   preserved LOOP role/status, session cookie, and role-based dashboard route.
5. Test cancellation, provider rejection, invalid/expired code, invalid
   state/nonce, missing/private-relay email, unlinked existing accounts,
   already-linked identities, disabled configuration, pending onboarding,
   suspended/disabled accounts, and role mismatch. Confirm no privileged
   account is created or promoted.
6. Repeat against production callback URLs with HTTPS, production secrets,
   secure cookie flags, correct provider branding, and provider-approved
   domains. Do not mark a provider functional until a real end-to-end test
   passes.

Current provider status: **Google, Microsoft, Zoho, and Apple are all awaiting
backend implementation, developer-console credentials, and end-to-end tests.**

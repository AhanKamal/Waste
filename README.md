# Waste marketplace frontend

The frontend foundation for LOOP, a waste management and recycling marketplace
for Consumers, Vendors, Recyclers, Managers, and Admins.

## Requirements

- Node.js
- npm

## Commands

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production build.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint.
- `npm run test` runs focused profile-access policy tests with Node's test runner.

## Frontend structure

```text
src/
  assets/       Static assets
  components/   Shared interface components
  constants/    Shared account role definitions
  context/      Shared application state (reserved)
  hooks/        Reusable React hooks
  layouts/      Shared page shells
  pages/        Route-level screens
  routes/       React Router configuration
  services/     API integration helpers
  styles/       Design tokens and shared styles
```

The app uses React Router, Tailwind CSS v4 through `@tailwindcss/vite`, and
Lucide React icons. Shared design tokens live in `src/styles/tokens.css`.
The API helper reads `VITE_API_BASE_URL` when configured and otherwise uses
`/api`. This repository currently contains no FastAPI service, PostgreSQL
schema, migrations, or configured authentication provider. The frontend calls
the expected API contract but does not create local accounts, sessions, or
permissions.

## Authentication integration status

The frontend includes:

- A sign-in form for Consumer, Vendor, Recycler, Manager, and Admin. The
  selected role is sent as `requestedRole` and is never treated as authority.
- A Consumer registration form and Vendor/Recycler onboarding forms.
- No public Manager or Admin registration.
- Session-gated dashboard, profile, and settings routes for all five roles.
  Active and pending accounts can view their role dashboard; pending accounts
  and incomplete profiles remain read-only.
- A profile editor that loads a backend-defined role-specific field schema,
  saves partial changes, and refreshes the session to recheck access status.
- Dashboard profile progress and application-approval status indicators.
- Cookie-based requests with `credentials: include`; credentials and session
  tokens are not stored in browser storage.

The following API contract is prepared in `src/services/authService.js` and
must be implemented by the backend before sign-in, registration, onboarding,
or dashboard access can succeed:

| Method | Endpoint | Expected behavior |
| --- | --- | --- |
| `POST` | `/auth/login` | Accept `{ identifier, password, requestedRole }`; verify credentials and actual role server-side; active and pending accounts may receive a session, while every operation remains status-gated; set an HttpOnly session cookie and return the user access fields described below. |
| `GET` | `/auth/session` | Validate the cookie and return the user role, account `status`, `profileCompletionStatus`, `profileCompletionPercentage`, `missingRequiredFields`, separate `applicationApprovalStatus`, and `adminProvisioned` for Manager/Admin accounts; otherwise return `401`. Pending accounts may get read-only sessions. |
| `POST` | `/auth/register/consumer` | Accept `{ fullName, email, mobileNumber, password, termsAccepted }`; create an active or verification-pending Consumer identity, set the same secure session cookie, and return `{ account: { accountId, role: "consumer", status } }`. Profile fields may be incomplete. |
| `POST` | `/onboarding/vendor-applications` | Accept `{ businessName, contactName, email, mobileNumber, businessAddress, businessType, verificationInformation, password, termsAccepted }` with profile details allowed to be partial; create a Vendor onboarding account plus a separate pending application, set the same session cookie, and return `{ account: { accountId, role: "vendor", status }, application: { applicationId, status: "pending" } }`. The pending role grants dashboard/profile access only, never Vendor operations. |
| `POST` | `/onboarding/recycler-applications` | Accept `{ businessName, contactName, email, mobileNumber, businessAddress, materialsAccepted, capabilities, verificationInformation, password, termsAccepted }` with profile details allowed to be partial; create a Recycler onboarding account plus a separate pending application, set the same session cookie, and return `{ account: { accountId, role: "recycler", status }, application: { applicationId, status: "pending" } }`. The pending role grants dashboard/profile access only, never Recycler operations. |
| `GET` | `/auth/profile` | Return the authenticated role's profile fields as `{ profile: { fields: [{ name, label, value, type, required, editable, options }] } }`. The required field schema is defined by the backend. |
| `PATCH` | `/auth/profile` | Accept `{ fields }`, validate only allowlisted fields, persist partial updates, recalculate profile completion, and return the refreshed profile schema. Empty mandatory fields are allowed while saving progress. |
| `GET` | `/auth/oauth/{provider}/start?requestedRole={role}` | Validate the provider, generate a one-time state/nonce and PKCE transaction server-side, then return `{ authorizationUrl }`. The requested role is untrusted context only. |
| `GET` or `POST` | `/auth/oauth/{provider}/callback` | Provider-registered backend callback. Validate state, nonce, issuer, signature, audience, expiry, code, and PKCE; map only by stable provider subject; issue the same session cookie and redirect to `/auth/callback`. New Consumer or Vendor/Recycler onboarding identities must remain profile-incomplete and/or application-pending with no operational access. Manager/Admin identities must already be provisioned. Accept Apple's configured form-post response. |
| `POST` | `/auth/oauth/link/{provider}` | For an authenticated account, start a provider linking flow only after recent account verification; return `{ authorizationUrl }`. |
| `DELETE` | `/auth/oauth/link/{provider}` | Unlink only after authorization and ensuring the account retains a recovery/sign-in method. |

Admin-only backend endpoints still need to be designed and implemented for
reviewing Vendor/Recycler applications and provisioning Manager/Admin
accounts. A Vendor/Recycler applicant may have a restricted LOOP account
before approval, but an approved application is a separate requirement for
operational access. Admin endpoints must be protected by server-side
permissions and audit every decision. The first Admin must be created by a
controlled bootstrap operation, not by a public endpoint.

Expected login error responses use a non-enumerating generic `401` for invalid
credentials. Status-specific codes such as `ACCOUNT_PENDING`,
`ACCOUNT_SUSPENDED`, `ACCOUNT_DISABLED`, `ACCOUNT_REJECTED`, and
`ROLE_MISMATCH` should only be returned after the password has been verified.
The frontend maps these codes to user guidance and does not rely on them for
authorization.

## Progressive profile completion and backend authorization

The frontend treats the session fields only as guidance for the read-only UI.
The backend must calculate the mandatory fields for each role, persist/recompute
profile completion after every profile change, and enforce operational access
on each relevant API endpoint:

- Consumer operations require an active account and complete mandatory
  Consumer profile.
- Vendor/Recycler operations require a complete business profile, active
  account, and separately approved application.
- Manager/Admin operations require a complete mandatory profile, an active
  account, and provisioning by an authorized Admin.
- Profile/dashboard reads and partial profile updates may be allowed for
  incomplete or application-pending accounts. Suspended, disabled, or rejected
  accounts must follow the backend's account-status policy.
- After profile updates or application approval/rejection, recalculate access
  server-side. Return non-sensitive error codes such as `PROFILE_INCOMPLETE`,
  `APPLICATION_APPROVAL_REQUIRED`, or `ACCOUNT_NOT_ACTIVE` when an operation is
  blocked; never rely on disabled frontend controls.

The profile field schema and missing-field labels are server-generated. Do not
duplicate the role's mandatory-field rules as frontend authorization logic.
OAuth sign-in must use this same account/session model and must not itself grant
operational permissions.

## Backend implementation plan

1. Add a FastAPI service and PostgreSQL migration system; keep one central
   `users` identity table with a unique normalized email, password hash, role,
   account status (`pending`, `active`, `rejected`, `suspended`, `disabled`),
   unique `account_id`, and creation/update timestamps. Persist terms version
   and acceptance timestamp for public registration.
2. Add `roles`, `user_profiles` with completion status/percentage and
   recalculation timestamp, `vendor_applications` and `recycler_applications`
   with independent approval status, `sessions`, `password_reset_tokens`,
   `email_verification_tokens`, and `audit_logs`, with foreign keys, indexes,
   and uniqueness constraints. Applications must not duplicate credentials.
3. Generate each account ID in PostgreSQL using a role-specific `NO CYCLE`
   sequence starting at `10001`: `CON-` Consumer, `VEN-` Vendor, `REC-`
   Recycler, `MGR-` Manager, and `ADM-` Admin. Add a unique constraint on
   `users.account_id`. `nextval` is concurrency-safe and does not reuse values
   after rollback or account deletion. Never generate IDs in frontend code or
   from an in-memory "latest ID".
4. Hash passwords with Argon2id; use opaque, revocable server sessions in
   HttpOnly, Secure, SameSite cookies; add rate limiting, CSRF defenses where
   applicable, email verification, single-use expiring password-reset tokens,
   and security audit events.
5. Restrict Vendor/Recycler application approval, Manager provisioning, and
   Admin provisioning to authorized Admin permissions. Create the first Admin
   only through a controlled deployment/bootstrap process, never public
   registration. Enforce role permissions on every protected API request.
6. Implement and test the endpoints above plus logout, password reset,
   verification, onboarding review, and account provisioning. Only then
   replace the dashboard shells with live role-specific features.

No backend endpoints, database tables, account IDs, or authentication sessions
have been implemented in this frontend repository. Password reset and OAuth
remain unavailable until their backend providers and endpoints are configured.
Publish and link the actual Terms and Conditions and privacy notice before
relying on the Consumer registration acceptance checkbox in production.

Social login setup, provider-console instructions, callback requirements, and
the current provider implementation boundary are documented in
[OAUTH_SETUP.md](./OAUTH_SETUP.md). Google, Microsoft, Zoho, and Apple are not
configured or end-to-end tested in this repository.

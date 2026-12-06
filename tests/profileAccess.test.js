import assert from 'node:assert/strict'
import test from 'node:test'
import { getOperationalAccessState } from '../src/utils/profileAccess.js'

test('Consumer operations require an active account and complete profile', () => {
  const incomplete = getOperationalAccessState({
    role: 'consumer',
    status: 'active',
    profileCompletionStatus: 'incomplete',
  })
  const complete = getOperationalAccessState({
    role: 'consumer',
    status: 'active',
    profileCompletionStatus: 'complete',
  })

  assert.equal(incomplete.allowed, false)
  assert.equal(complete.allowed, true)
})

test('Vendor and Recycler operations require complete profiles and approval', () => {
  for (const role of ['vendor', 'recycler']) {
    assert.equal(
      getOperationalAccessState({
        role,
        status: 'active',
        profileCompletionStatus: 'complete',
        applicationApprovalStatus: 'pending',
      }).allowed,
      false,
    )
    assert.equal(
      getOperationalAccessState({
        role,
        status: 'active',
        profileCompletionStatus: 'complete',
        applicationApprovalStatus: 'approved',
      }).allowed,
      true,
    )
  }
})

test('Manager and Admin operations require authorized provisioning and active status', () => {
  for (const role of ['manager', 'admin']) {
    assert.equal(
      getOperationalAccessState({
        role,
        status: 'active',
        profileCompletionStatus: 'complete',
        adminProvisioned: false,
      }).allowed,
      false,
    )
    assert.equal(
      getOperationalAccessState({
        role,
        status: 'active',
        profileCompletionStatus: 'complete',
        adminProvisioned: true,
      }).allowed,
      true,
    )
  }

  assert.equal(
    getOperationalAccessState({
      role: 'admin',
      status: 'pending',
      profileCompletionStatus: 'complete',
      adminProvisioned: true,
    }).allowed,
    false,
  )

  assert.equal(
    getOperationalAccessState({
      role: 'manager',
      status: 'active',
      profileCompletionStatus: 'incomplete',
      adminProvisioned: true,
    }).allowed,
    false,
  )
})

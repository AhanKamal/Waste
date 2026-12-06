function getOperationalAccessState(user) {
  const reasons = []

  if (user.status !== 'active') {
    reasons.push('Your account must be active before operational actions are enabled.')
  }

  if (user.profileCompletionStatus !== 'complete') {
    reasons.push('Complete the mandatory profile details to unlock operational actions.')
  }

  if (user.role === 'vendor' || user.role === 'recycler') {
    if (user.applicationApprovalStatus === 'pending') {
      reasons.push('Admin approval is still pending for this application.')
    } else if (user.applicationApprovalStatus === 'rejected') {
      reasons.push('This application was not approved. Contact LOOP support for help.')
    } else if (user.applicationApprovalStatus !== 'approved') {
      reasons.push('Application approval has not been confirmed.')
    }
  }

  if (
    (user.role === 'manager' || user.role === 'admin') &&
    user.adminProvisioned !== true
  ) {
    reasons.push('This account must be provisioned by an authorized Admin.')
  }

  if (!['consumer', 'vendor', 'recycler', 'manager', 'admin'].includes(user.role)) {
    reasons.push('The account role could not be verified.')
  }

  return { allowed: reasons.length === 0, reasons }
}

function getProfileCompletionPercentage(user) {
  const percentage = user.profileCompletionPercentage

  return Number.isFinite(percentage)
    ? Math.max(0, Math.min(100, percentage))
    : null
}

export { getOperationalAccessState, getProfileCompletionPercentage }

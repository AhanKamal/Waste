const ACCOUNT_ROLES = Object.freeze([
  { value: 'consumer', label: 'Consumer', dashboardPath: '/consumer/dashboard' },
  { value: 'vendor', label: 'Vendor', dashboardPath: '/vendor/dashboard' },
  { value: 'recycler', label: 'Recycler', dashboardPath: '/recycler/dashboard' },
  { value: 'manager', label: 'Manager', dashboardPath: '/manager/dashboard' },
  { value: 'admin', label: 'Admin', dashboardPath: '/admin/dashboard' },
])

function normalizeAccountRole(role) {
  if (role === 'customer') {
    return 'consumer'
  }

  return ACCOUNT_ROLES.some((accountRole) => accountRole.value === role)
    ? role
    : null
}

function getDashboardPath(role) {
  return ACCOUNT_ROLES.find((accountRole) => accountRole.value === role)
    ?.dashboardPath
}

export { ACCOUNT_ROLES, getDashboardPath, normalizeAccountRole }

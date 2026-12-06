import { Route, Routes } from 'react-router-dom'
import SiteLayout from '../layouts/SiteLayout.jsx'
import { ACCOUNT_ROLES } from '../constants/accountRoles.js'
import AccountProfilePage from '../pages/AccountProfilePage.jsx'
import AccountSettingsPage from '../pages/AccountSettingsPage.jsx'
import AccountActionPage from '../pages/AccountActionPage.jsx'
import HomePage from '../pages/HomePage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import OAuthCallbackPage from '../pages/OAuthCallbackPage.jsx'
import RegistrationPage from '../pages/RegistrationPage.jsx'
import RoleDashboardPage from '../pages/RoleDashboardPage.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/auth/callback" element={<OAuthCallbackPage />} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route path="/profile" element={<AccountProfilePage />} />
      <Route path="/settings" element={<AccountSettingsPage />} />
      <Route path="/forgot-password" element={<AccountActionPage />} />
      {ACCOUNT_ROLES.map((role) => (
        <Route
          element={<RoleDashboardPage role={role.value} />}
          key={role.value}
          path={role.dashboardPath}
        />
      ))}
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes

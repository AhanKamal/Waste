import { createContext, useContext } from 'react'

const AccountAccessContext = createContext(null)

function useAccountAccess() {
  const context = useContext(AccountAccessContext)

  if (!context) {
    throw new Error('Account access must be used inside a protected account route.')
  }

  return context
}

export { AccountAccessContext, useAccountAccess }

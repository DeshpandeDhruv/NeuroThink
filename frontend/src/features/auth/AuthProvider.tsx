import { useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue } from './authContext'
import type { AuthGateway, AuthOutcome } from './authGateway'

export function AuthProvider({ authGateway, children }: { authGateway: AuthGateway; children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState(() => authGateway.getCurrentUser())

  const authContextValue = useMemo<AuthContextValue>(() => {
    const applyOutcome = (outcome: AuthOutcome) => {
      if (outcome.status === 'signedIn') setCurrentUser(outcome.user)
      return outcome
    }

    return {
      currentUser,
      signUp: async (credentials) => applyOutcome(await authGateway.signUp(credentials)),
      logIn: async (credentials) => applyOutcome(await authGateway.logIn(credentials)),
      logOut: async () => {
        await authGateway.logOut()
        setCurrentUser(null)
      },
    }
  }, [authGateway, currentUser])

  return <AuthContext value={authContextValue}>{children}</AuthContext>
}

import { createContext, useContext } from 'react'
import type { AuthOutcome, Credentials, User } from './authGateway'

export type AuthContextValue = {
  currentUser: User | null
  signUp: (credentials: Credentials) => Promise<AuthOutcome>
  logIn: (credentials: Credentials) => Promise<AuthOutcome>
  logOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const authContextValue = useContext(AuthContext)
  if (!authContextValue) throw new Error('useAuth must be used inside AuthProvider')
  return authContextValue
}

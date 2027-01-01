export type User = { email: string }

export type Credentials = { email: string; password: string }

export type AuthOutcome = { status: 'signedIn'; user: User } | { status: 'rejected'; message: string }

export type AuthGateway = {
  getCurrentUser: () => User | null
  signUp: (credentials: Credentials) => Promise<AuthOutcome>
  logIn: (credentials: Credentials) => Promise<AuthOutcome>
  logOut: () => Promise<void>
}

export const getDisplayName = ({ email }: User): string => email.split('@')[0] || email

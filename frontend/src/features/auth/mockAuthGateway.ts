import type { AuthGateway, AuthOutcome, Credentials } from './authGateway'

const registeredEmailsKey = 'neurothink.registeredEmails'
const currentEmailKey = 'neurothink.currentEmail'
const minimumPasswordLength = 8
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const normalizeEmail = (email: string) => email.trim().toLowerCase()

const rejectWith = (message: string): AuthOutcome => ({ status: 'rejected', message })

function findCredentialsProblem({ email, password }: Credentials): string | null {
  if (!emailPattern.test(normalizeEmail(email))) return 'Enter a full email address, like name@example.com.'
  if (password.length < minimumPasswordLength) return `Use a password with at least ${minimumPasswordLength} characters.`
  return null
}

function readRegisteredEmails(storage: Storage): string[] {
  try {
    const storedValue: unknown = JSON.parse(storage.getItem(registeredEmailsKey) ?? '[]')
    return Array.isArray(storedValue) ? storedValue.filter((email) => typeof email === 'string') : []
  } catch {
    return []
  }
}

export function createMockAuthGateway(storage: Storage): AuthGateway {
  const signInAs = (email: string): AuthOutcome => {
    storage.setItem(currentEmailKey, email)
    return { status: 'signedIn', user: { email } }
  }

  return {
    getCurrentUser: () => {
      const email = storage.getItem(currentEmailKey)
      return email ? { email } : null
    },
    signUp: async (credentials) => {
      const problem = findCredentialsProblem(credentials)
      if (problem) return rejectWith(problem)
      const email = normalizeEmail(credentials.email)
      const registeredEmails = readRegisteredEmails(storage)
      if (registeredEmails.includes(email)) return rejectWith('This email already has an account. Log in instead.')
      storage.setItem(registeredEmailsKey, JSON.stringify([...registeredEmails, email]))
      return signInAs(email)
    },
    logIn: async (credentials) => {
      const problem = findCredentialsProblem(credentials)
      if (problem) return rejectWith(problem)
      const email = normalizeEmail(credentials.email)
      if (!readRegisteredEmails(storage).includes(email)) return rejectWith('No account uses this email. Sign up instead.')
      return signInAs(email)
    },
    logOut: async () => storage.removeItem(currentEmailKey),
  }
}

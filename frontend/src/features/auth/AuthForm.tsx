import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Button } from '@/shared/ui/Button'
import { AuthField } from './AuthField'
import { useAuth } from './authContext'
import { logInPath, signUpPath, type AuthMode } from './authMode'

const authModeContent = {
  signUp: {
    submitLabel: 'Sign up and play',
    switchPrompt: 'Been here before?',
    switchLabel: 'Log in',
    switchPath: logInPath,
    passwordAutoComplete: 'new-password',
  },
  logIn: {
    submitLabel: 'Log in and play',
    switchPrompt: 'First time here?',
    switchLabel: 'Sign up',
    switchPath: signUpPath,
    passwordAutoComplete: 'current-password',
  },
} as const

export function AuthForm({ authMode, onSignedIn }: { authMode: AuthMode; onSignedIn: () => void }) {
  const { signUp, logIn } = useAuth()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { submitLabel, switchPrompt, switchLabel, switchPath, passwordAutoComplete } = authModeContent[authMode]

  const submitCredentials = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const credentials = { email: String(formData.get('email')), password: String(formData.get('password')) }
    setIsSubmitting(true)
    setErrorMessage(null)
    try {
      const outcome = await (authMode === 'signUp' ? signUp(credentials) : logIn(credentials))
      if (outcome.status === 'signedIn') onSignedIn()
      else setErrorMessage(outcome.message)
    } catch {
      setErrorMessage('Something went wrong. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={submitCredentials} noValidate className="max-w-md space-y-3">
      <AuthField label="Email" name="email" type="email" autoComplete="email" autoFocus={authMode === 'logIn'} />
      <AuthField label="Password" name="password" type="password" autoComplete={passwordAutoComplete} />
      {errorMessage && (
        <p role="alert" className="px-1 text-sm text-warning">
          {errorMessage}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>
        <p className="text-sm text-ink-muted">
          {switchPrompt}{' '}
          <Link to={switchPath} className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4">
            {switchLabel}
          </Link>
        </p>
      </div>
    </form>
  )
}

import { useState, type FormEvent } from 'react'
import { Button } from '@/shared/ui/Button'
import { useAuth } from './authContext'

type AuthMode = 'signUp' | 'logIn'

const authModeText = {
  signUp: { submit: 'Sign up and play', switchPrompt: 'Already have an account?', switchAction: 'Log in' },
  logIn: { submit: 'Log in and play', switchPrompt: 'New here?', switchAction: 'Sign up' },
} as const

const inputClassName =
  'mt-1.5 block h-12 w-full rounded-md border border-line bg-surface px-3.5 text-base text-ink'

export function AuthForm({ onSignedIn }: { onSignedIn: () => void }) {
  const { signUp, logIn } = useAuth()
  const [authMode, setAuthMode] = useState<AuthMode>('signUp')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const modeText = authModeText[authMode]

  const switchAuthMode = () => {
    setAuthMode(authMode === 'signUp' ? 'logIn' : 'signUp')
    setErrorMessage(null)
  }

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
    <div>
      <form onSubmit={submitCredentials} noValidate className="space-y-4">
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" className={inputClassName} />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            name="password"
            type="password"
            autoComplete={authMode === 'signUp' ? 'new-password' : 'current-password'}
            className={inputClassName}
          />
        </label>
        {errorMessage && (
          <p role="alert" className="text-sm text-warning">
            {errorMessage}
          </p>
        )}
        <Button type="submit" disabled={isSubmitting} className="h-12 w-full text-base">
          {modeText.submit}
        </Button>
      </form>
      <p className="mt-3 text-sm text-ink-muted">
        {modeText.switchPrompt}{' '}
        <button type="button" onClick={switchAuthMode} className="min-h-11 px-1 font-semibold text-ink underline underline-offset-4">
          {modeText.switchAction}
        </button>
      </p>
    </div>
  )
}

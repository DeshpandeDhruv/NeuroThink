import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AuthForm } from '@/features/auth/AuthForm'
import { AuthProvider } from '@/features/auth/AuthProvider'
import { createMockAuthGateway } from '@/features/auth/mockAuthGateway'

const credentials = { email: ' Player@Example.com ', password: 'knight-to-f3' }

beforeEach(() => localStorage.clear())

describe('createMockAuthGateway', () => {
  it('signs up, restores and logs out a user without storing the password', async () => {
    const authGateway = createMockAuthGateway(localStorage)
    await authGateway.signUp(credentials)
    expect(createMockAuthGateway(localStorage).getCurrentUser()).toEqual({ email: 'player@example.com' })
    expect(JSON.stringify({ ...localStorage })).not.toContain(credentials.password)
    await authGateway.logOut()
    expect(authGateway.getCurrentUser()).toBeNull()
    expect((await authGateway.logIn(credentials)).status).toBe('signedIn')
  })

  it('rejects duplicates, unknown accounts and invalid input', async () => {
    const authGateway = createMockAuthGateway(localStorage)
    expect((await authGateway.logIn(credentials)).status).toBe('rejected')
    await authGateway.signUp(credentials)
    expect((await authGateway.signUp(credentials)).status).toBe('rejected')
    expect((await authGateway.signUp({ ...credentials, email: 'player' })).status).toBe('rejected')
    expect((await authGateway.signUp({ email: 'new@example.com', password: 'short' })).status).toBe('rejected')
  })

  it('survives corrupted storage', async () => {
    localStorage.setItem('neurothink.registeredEmails', '{broken')
    expect((await createMockAuthGateway(localStorage).signUp(credentials)).status).toBe('signedIn')
  })
})

describe('AuthForm', () => {
  it('shows a problem, then signs in once it is fixed', async () => {
    const handleSignedIn = vi.fn()
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <AuthProvider authGateway={createMockAuthGateway(localStorage)}>
          <AuthForm authMode="signUp" onSignedIn={handleSignedIn} />
        </AuthProvider>
      </MemoryRouter>,
    )
    await user.type(screen.getByLabelText('Email'), 'player')
    await user.type(screen.getByLabelText('Password'), 'knight-to-f3')
    await user.click(screen.getByRole('button', { name: 'Sign up and play' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('full email address')
    await user.type(screen.getByLabelText('Email'), '@example.com')
    await user.click(screen.getByRole('button', { name: 'Sign up and play' }))
    await vi.waitFor(() => expect(handleSignedIn).toHaveBeenCalledOnce())
  })
})

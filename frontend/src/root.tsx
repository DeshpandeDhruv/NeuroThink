import '@fontsource-variable/schibsted-grotesk'
import '@/shared/styles/theme.css'
import { useState, type ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { AuthProvider } from '@/features/auth/AuthProvider'
import { createMockAuthGateway } from '@/features/auth/mockAuthGateway'

const bodyClassName = [
  'min-h-dvh bg-canvas font-sans text-ink',
  'selection:bg-accent selection:text-accent-ink',
  '[&_button:enabled]:cursor-pointer',
  '[&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-accent',
].join(' ')

export const meta = () => [
  { title: 'NeuroThink' },
  { name: 'description', content: 'Play chess against NeuroThink, a bot based on DeepMind’s AlphaZero paper.' },
  { name: 'theme-color', content: '#14211e' },
]

export const links = () => [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scheme-dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className={bodyClassName}>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export function HydrateFallback() {
  return null
}

export default function Root() {
  const [authGateway] = useState(() => createMockAuthGateway(window.localStorage))

  return (
    <AuthProvider authGateway={authGateway}>
      <Outlet />
    </AuthProvider>
  )
}

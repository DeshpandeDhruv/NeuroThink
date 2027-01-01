import type { ReactNode } from 'react'
import { Link } from 'react-router'

export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <Link to="/" className="text-xl font-bold tracking-tight">
        NeuroThink
      </Link>
      <div className="flex min-w-0 items-center gap-4 text-sm">{children}</div>
    </header>
  )
}

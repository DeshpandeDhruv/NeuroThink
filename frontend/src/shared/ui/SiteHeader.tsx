import type { ReactNode } from 'react'
import { Logo } from './Logo'

export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header>
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        {children}
      </div>
    </header>
  )
}

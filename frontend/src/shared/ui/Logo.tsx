import { Link } from 'react-router'

export function Logo() {
  return (
    <Link to="/" className="flex min-h-11 shrink-0 items-center gap-3 text-xl sm:text-2xl font-bold tracking-tight">
      <img src="/logo.png" alt="" className="h-14 w-auto" />
      NeuroThink
    </Link>
  )
}

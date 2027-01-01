import { defaultPieces } from 'react-chessboard'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { AccountControls } from '@/features/auth/AccountControls'
import { AuthForm } from '@/features/auth/AuthForm'
import { useAuth } from '@/features/auth/authContext'
import { readAuthMode } from '@/features/auth/authMode'
import { getButtonClassName } from '@/shared/ui/buttonStyles'
import { SiteFooter } from '@/shared/ui/SiteFooter'
import { SiteHeader } from '@/shared/ui/SiteHeader'
import { FeaturedGameBoard } from './FeaturedGameBoard'

export default function HomePage() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [searchParameters] = useSearchParams()
  const authMode = readAuthMode(searchParameters)

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader>
        <AccountControls />
      </SiteHeader>
      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-12 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div>
          <h1 className="text-5xl leading-[1.04] font-bold tracking-tight text-balance sm:text-7xl">
            Attention is all you need.
          </h1>
          <p className="mt-5 mb-8 max-w-md text-lg text-ink-muted">
            NeuroThink never looks away from the board. Choose a color and a time control , and let us see who wins . 
          </p>
          {currentUser ? (
            <Link to="/play" className={`${getButtonClassName('primary')} h-14 text-lg`}>
              <span aria-hidden="true" className="-ml-2 size-9">
                {defaultPieces.wN?.({ fill: 'var(--color-accent-ink)' })}
              </span>
              Play a game
            </Link>
          ) : (
            <AuthForm key={authMode} authMode={authMode} onSignedIn={() => void navigate('/play')} />
          )}
        </div>
        <div className="w-full max-w-[42rem] lg:max-w-[min(42rem,calc(100dvh-17rem))] lg:justify-self-end">
          <FeaturedGameBoard />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

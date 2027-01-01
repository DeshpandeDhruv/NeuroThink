import { Link, useNavigate } from 'react-router'
import { AuthForm } from '@/features/auth/AuthForm'
import { useAuth } from '@/features/auth/authContext'
import { SiteHeader } from '@/shared/ui/SiteHeader'
import { FeaturedGameBoard } from './FeaturedGameBoard'

export default function HomePage() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid gap-12 pt-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start lg:gap-16 lg:pt-10">
          <div>
            <h1 className="text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl">
              Play the bot that teaches itself chess.
            </h1>
            <p className="mt-5 mb-8 text-lg text-ink-muted">
              Choose a clock, take a side, and see if you can beat NeuroThink.
            </p>
            {currentUser ? (
              <Link
                to="/play"
                className="flex h-14 items-center justify-center rounded-md bg-accent text-lg font-semibold text-accent-ink hover:bg-accent-hover"
              >
                Play a game
              </Link>
            ) : (
              <AuthForm onSignedIn={() => void navigate('/play')} />
            )}
          </div>
          <div className="w-full max-w-[38rem] lg:justify-self-end">
            <FeaturedGameBoard />
          </div>
        </div>
        <section className="mt-20 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight">How it learns</h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-muted">
            NeuroThink follows DeepMind’s AlphaZero paper. Instead of being told what a good move looks like, it plays
            itself, sees who won, and adjusts. We are still building that bot, so for now you will play a simple
            stand-in.
          </p>
        </section>
      </main>
    </>
  )
}

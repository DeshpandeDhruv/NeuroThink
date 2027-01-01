import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '@/features/auth/authContext'
import type { PlayerColor } from '@/features/game/domain/gameTypes'
import { timeControls } from '@/features/game/domain/timeControls'
import { SiteHeader } from '@/shared/ui/SiteHeader'

type ColorPreference = PlayerColor | 'random'

const colorPreferences: { value: ColorPreference; label: string }[] = [
  { value: 'white', label: 'White' },
  { value: 'random', label: 'Random' },
  { value: 'black', label: 'Black' },
]

const resolveColorPreference = (colorPreference: ColorPreference): PlayerColor =>
  colorPreference === 'random' ? (Math.random() < 0.5 ? 'white' : 'black') : colorPreference

const getTimeSquareClassName = (squareIndex: number): string => {
  const isLightInTwoColumns = squareIndex % 4 === 0 || squareIndex % 4 === 3
  const isLightInThreeColumns = squareIndex % 2 === 0
  const phoneClassName = isLightInTwoColumns ? 'bg-board-light text-piece-black' : 'bg-board-deep text-piece-white'
  const desktopClassName = isLightInThreeColumns
    ? 'sm:bg-board-light sm:text-piece-black'
    : 'sm:bg-board-deep sm:text-piece-white'
  return `${phoneClassName} ${desktopClassName}`
}

export default function LobbyPage() {
  const { currentUser, logOut } = useAuth()
  const navigate = useNavigate()
  const [colorPreference, setColorPreference] = useState<ColorPreference>('white')

  const startGame = (timeControlId: string) => {
    const searchParameters = new URLSearchParams({
      time: timeControlId,
      color: resolveColorPreference(colorPreference),
    })
    void navigate(`/game?${searchParameters}`)
  }

  return (
    <>
      <SiteHeader>
        <span className="truncate text-ink-muted">{currentUser?.email}</span>
        <button type="button" onClick={() => void logOut()} className="min-h-11 shrink-0 font-semibold">
          Log out
        </button>
      </SiteHeader>
      <main className="mx-auto max-w-3xl px-4 pt-8 pb-16 sm:px-6 sm:pt-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">How long a game?</h1>
        <p className="mt-3 text-ink-muted">Pick a time and the game starts. White’s first move starts the clock.</p>
        <fieldset className="mt-8">
          <legend className="text-sm font-medium">Play as</legend>
          <div className="mt-2 flex w-fit rounded-md border border-line p-1">
            {colorPreferences.map(({ value, label }) => (
              <label
                key={value}
                className="flex min-h-11 cursor-pointer items-center rounded px-5 font-medium text-ink-muted has-checked:bg-ink has-checked:text-canvas has-focus-visible:outline-2 has-focus-visible:outline-accent"
              >
                <input
                  type="radio"
                  name="colorPreference"
                  value={value}
                  checked={colorPreference === value}
                  onChange={() => setColorPreference(value)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <ul className="mt-8 grid grid-cols-2 overflow-hidden rounded sm:grid-cols-3">
          {timeControls.map((timeControl, squareIndex) => (
            <li key={timeControl.id} className={getTimeSquareClassName(squareIndex)}>
              <button
                type="button"
                onClick={() => startGame(timeControl.id)}
                className="h-32 w-full text-3xl font-bold tracking-tight -outline-offset-4 transition-colors hover:bg-accent hover:text-accent-ink sm:h-40 sm:text-4xl"
              >
                {timeControl.label}
              </button>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AccountControls } from '@/features/auth/AccountControls'
import { defaultTimeControl, timeControlGroups } from '@/features/game/domain/timeControls'
import { Button } from '@/shared/ui/Button'
import { SiteFooter } from '@/shared/ui/SiteFooter'
import { SiteHeader } from '@/shared/ui/SiteHeader'
import { ChoiceButton } from './ChoiceButton'
import { ClockPreview } from './ClockPreview'
import { colorPreferences, resolveColorPreference, type ColorPreference } from './colorPreference'

export default function LobbyPage() {
  const navigate = useNavigate()
  const [timeControl, setTimeControl] = useState(defaultTimeControl)
  const [colorPreference, setColorPreference] = useState<ColorPreference>('white')
  const incrementSeconds = timeControl.incrementMilliseconds / 1_000

  const startGame = () => {
    const searchParameters = new URLSearchParams({
      time: timeControl.id,
      color: resolveColorPreference(colorPreference),
    })
    void navigate(`/game?${searchParameters}`)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader>
        <AccountControls />
      </SiteHeader>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-16 sm:px-6 sm:pt-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Set the clock</h1>
        <div className="mt-6">
          <ClockPreview timeControl={timeControl} colorPreference={colorPreference} />
        </div>
        <p className="mt-3 text-ink-muted">
          {incrementSeconds > 0
            ? `Each move adds ${incrementSeconds} ${incrementSeconds === 1 ? 'second' : 'seconds'} to your clock.`
            : 'No time is added after a move.'}
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {timeControlGroups.map((group) => (
            <fieldset key={group.name}>
              <legend className="mb-2 font-medium">{group.name}</legend>
              <div className="flex gap-2">
                {group.timeControls.map((groupTimeControl) => (
                  <ChoiceButton
                    key={groupTimeControl.id}
                    groupName="timeControl"
                    value={groupTimeControl.id}
                    label={groupTimeControl.label}
                    isSelected={groupTimeControl.id === timeControl.id}
                    onSelect={() => setTimeControl(groupTimeControl)}
                  />
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="mt-8 grid items-end gap-6 sm:grid-cols-3">
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 font-medium">Your pieces</legend>
            <div className="flex gap-2">
              {colorPreferences.map(({ value, label }) => (
                <ChoiceButton
                  key={value}
                  groupName="colorPreference"
                  value={value}
                  label={label}
                  isSelected={value === colorPreference}
                  onSelect={() => setColorPreference(value)}
                />
              ))}
            </div>
          </fieldset>
          <Button onClick={startGame} className="h-14 text-lg">
            Start game
          </Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

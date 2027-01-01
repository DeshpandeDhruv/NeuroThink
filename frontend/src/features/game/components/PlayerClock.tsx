import { formatClock } from '../domain/clock'

type PlayerClockProps = { playerName: string; remainingMilliseconds: number; isActive: boolean }

const lowTimeMilliseconds = 20_000

export function PlayerClock({ playerName, remainingMilliseconds, isActive }: PlayerClockProps) {
  const isLowOnTime = remainingMilliseconds < lowTimeMilliseconds
  const [minutes, seconds] = formatClock(remainingMilliseconds).split(':')
  const clockColor = isActive ? 'text-accent' : isLowOnTime ? 'text-warning' : 'text-ink-muted'

  return (
    <div className="flex items-baseline justify-between gap-4 lg:block">
      <p className="truncate text-base font-medium">{playerName}</p>
      <p
        role="timer"
        aria-label={`${playerName} time left`}
        className={`text-4xl font-semibold tracking-tight tabular-nums lg:text-7xl ${clockColor}`}
      >
        {minutes}
        <span className="proportional-nums">:</span>
        {seconds}
      </p>
    </div>
  )
}

import { formatClock } from '@/features/game/domain/clock'
import { getOppositeColor, type PlayerColor, type TimeControl } from '@/features/game/domain/gameTypes'
import { ClockText } from '@/shared/ui/ClockText'
import type { ColorPreference } from './colorPreference'

type ClockPreviewProps = { timeControl: TimeControl; colorPreference: ColorPreference }

const clockFaceClassNames: Record<PlayerColor, string> = {
  white: 'bg-piece-white text-piece-black',
  black: 'bg-piece-black text-piece-white',
}

function ClockFace({ name, color, timeText }: { name: string; color: PlayerColor | null; timeText: string }) {
  const colorClassName = color ? clockFaceClassNames[color] : 'bg-surface text-ink'

  return (
    <div className={`flex min-w-0 flex-col justify-between rounded-2xl p-4 transition-colors sm:p-6 ${colorClassName}`}>
      <p className="truncate font-medium">{name}</p>
      <p className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-9xl">
        <ClockText clockText={timeText} />
      </p>
    </div>
  )
}

export function ClockPreview({ timeControl, colorPreference }: ClockPreviewProps) {
  const playerColor = colorPreference === 'random' ? null : colorPreference
  const timeText = formatClock(timeControl.initialMilliseconds)

  return (
    <div className="grid h-40 grid-cols-2 gap-2 rounded-3xl bg-board-deep p-2 sm:h-64 sm:gap-3 sm:p-3">
      <ClockFace name="You" color={playerColor} timeText={timeText} />
      <ClockFace name="NeuroThink bot" color={playerColor && getOppositeColor(playerColor)} timeText={timeText} />
    </div>
  )
}

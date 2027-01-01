import { Link } from 'react-router'
import { Button } from '@/shared/ui/Button'
import { getButtonClassName } from '@/shared/ui/buttonStyles'
import type { GameResult, PlayerColor } from '../domain/gameTypes'
import { describeGameResult } from '../domain/resultText'

type GameResultPanelProps = { result: GameResult; playerColor: PlayerColor; onRematch: () => void }

export function GameResultPanel({ result, playerColor, onRematch }: GameResultPanelProps) {
  const { headline, explanation } = describeGameResult(result, playerColor)

  return (
    <section role="status" aria-label="Game result">
      <h1 className="text-4xl font-bold tracking-tight">{headline}</h1>
      <p className="mt-1 text-ink-muted">{explanation}</p>
      <div className="mt-4 flex max-w-sm gap-3 lg:flex-col">
        <Button onClick={onRematch} className="flex-1">
          Rematch
        </Button>
        <Link to="/play" className={`${getButtonClassName('secondary')} flex-1`}>
          Change time
        </Link>
      </div>
    </section>
  )
}

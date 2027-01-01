import { Link } from 'react-router'
import { Button } from '@/shared/ui/Button'
import type { GameResult, PlayerColor } from '../domain/gameTypes'
import { describeGameResult } from '../domain/resultText'

type GameResultPanelProps = { result: GameResult; playerColor: PlayerColor; onRematch: () => void }

export function GameResultPanel({ result, playerColor, onRematch }: GameResultPanelProps) {
  const { headline, explanation } = describeGameResult(result, playerColor)

  return (
    <section role="status" aria-label="Game result">
      <h1 className="text-4xl font-bold tracking-tight">{headline}</h1>
      <p className="mt-1 text-ink-muted">{explanation}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button onClick={onRematch}>Rematch</Button>
        <Link to="/play" className="flex min-h-11 items-center px-2 font-semibold underline underline-offset-4">
          Change time
        </Link>
      </div>
    </section>
  )
}

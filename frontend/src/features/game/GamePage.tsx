import { useState } from 'react'
import { Navigate, useSearchParams } from 'react-router'
import { SiteHeader } from '@/shared/ui/SiteHeader'
import { GameBoard } from './components/GameBoard'
import { GameControls } from './components/GameControls'
import { GameResultPanel } from './components/GameResultPanel'
import { PlayerClock } from './components/PlayerClock'
import { getRemainingMilliseconds } from './domain/clock'
import { getOppositeColor, type PlayerColor } from './domain/gameTypes'
import { findTimeControl } from './domain/timeControls'
import type { GameSettings } from './gateway/gameSession'
import { createLocalGameSession } from './gateway/localGameSession'
import { useCurrentTime } from './hooks/useCurrentTime'
import { useGameSession } from './hooks/useGameSession'
import { useLeaveWarning } from './hooks/useLeaveWarning'
import { useMoveSound } from './hooks/useMoveSound'

const isPlayerColor = (value: string | null): value is PlayerColor => value === 'white' || value === 'black'

export default function GamePage() {
  const [searchParameters] = useSearchParams()
  const [gameNumber, setGameNumber] = useState(1)
  const timeControl = findTimeControl(searchParameters.get('time'))
  const firstGameColor = searchParameters.get('color')

  if (!timeControl || !isPlayerColor(firstGameColor)) return <Navigate to="/play" replace />

  const playerColor = gameNumber % 2 === 1 ? firstGameColor : getOppositeColor(firstGameColor)

  return (
    <ActiveGame
      key={gameNumber}
      gameSettings={{ playerColor, timeControl }}
      onRematch={() => setGameNumber(gameNumber + 1)}
    />
  )
}

function ActiveGame({ gameSettings, onRematch }: { gameSettings: GameSettings; onRematch: () => void }) {
  const { gameSession, gameState } = useGameSession(createLocalGameSession, gameSettings)
  const { playerColor, activeColor, playedMoves, result, clockStartedAt } = gameState
  const botColor = getOppositeColor(playerColor)
  const isGameInProgress = playedMoves.length > 0 && !result
  const currentTime = useCurrentTime(clockStartedAt !== null)
  const lastMove = playedMoves.at(-1)

  useLeaveWarning(isGameInProgress)
  useMoveSound(playedMoves.length)

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-6xl flex-1 content-start gap-3 px-4 pb-6 sm:px-6 lg:grid-cols-[min(100%,calc(100dvh-6.5rem))_minmax(17rem,1fr)] lg:grid-rows-[auto_1fr_auto] lg:gap-x-12">
        <div className="lg:col-start-2 lg:row-start-1">
          <PlayerClock
            playerName="NeuroThink bot"
            remainingMilliseconds={getRemainingMilliseconds(gameState, botColor, currentTime)}
            isActive={activeColor === botColor && !result}
          />
        </div>
        <div className="mx-auto w-full max-w-[calc(100dvh-16rem)] min-w-0 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:max-w-none">
          <GameBoard
            gameState={gameState}
            onMove={gameSession.submitMove}
            onCancelQueuedMove={gameSession.cancelQueuedMove}
          />
        </div>
        <div className="lg:col-start-2 lg:row-start-3">
          <PlayerClock
            playerName="You"
            remainingMilliseconds={getRemainingMilliseconds(gameState, playerColor, currentTime)}
            isActive={activeColor === playerColor && !result}
          />
        </div>
        <div className="lg:col-start-2 lg:row-start-2 lg:self-center">
          {result ? (
            <GameResultPanel result={result} playerColor={playerColor} onRematch={onRematch} />
          ) : (
            <GameControls
              drawOfferStatus={gameState.drawOfferStatus}
              onOfferDraw={gameSession.offerDraw}
              onResign={gameSession.resign}
            />
          )}
        </div>
        <p aria-live="polite" className="sr-only">
          {lastMove && `${activeColor === playerColor ? 'Bot' : 'You'} played ${lastMove.notation}`}
        </p>
      </main>
    </div>
  )
}

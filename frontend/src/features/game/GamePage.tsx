import { useState } from 'react'
import { Navigate, useSearchParams } from 'react-router'
import { AccountControls } from '@/features/auth/AccountControls'
import { useAuth } from '@/features/auth/authContext'
import { getDisplayName } from '@/features/auth/authGateway'
import { SiteHeader } from '@/shared/ui/SiteHeader'
import { GameBoard } from './components/GameBoard'
import { GameControls } from './components/GameControls'
import { GameResultPanel } from './components/GameResultPanel'
import { MoveHistory } from './components/MoveHistory'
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
  const { currentUser } = useAuth()
  const [gameNumber, setGameNumber] = useState(1)
  const [isHistoryOpen, setIsHistoryOpen] = useState(true)
  const timeControl = findTimeControl(searchParameters.get('time'))
  const firstGameColor = searchParameters.get('color')

  if (!timeControl || !isPlayerColor(firstGameColor)) return <Navigate to="/play" replace />

  const playerColor = gameNumber % 2 === 1 ? firstGameColor : getOppositeColor(firstGameColor)

  return (
    <ActiveGame
      key={gameNumber}
      gameSettings={{ playerColor, timeControl }}
      playerName={currentUser ? getDisplayName(currentUser) : 'You'}
      isHistoryOpen={isHistoryOpen}
      onToggleHistory={() => setIsHistoryOpen(!isHistoryOpen)}
      onRematch={() => setGameNumber(gameNumber + 1)}
    />
  )
}

type ActiveGameProps = {
  gameSettings: GameSettings
  playerName: string
  isHistoryOpen: boolean
  onToggleHistory: () => void
  onRematch: () => void
}

function ActiveGame({ gameSettings, playerName, isHistoryOpen, onToggleHistory, onRematch }: ActiveGameProps) {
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
      <SiteHeader>{!isGameInProgress && <AccountControls />}</SiteHeader>
      <main className="grid w-full gap-3 px-4 py-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,calc(100dvh-8rem))_15rem] lg:grid-rows-[auto_1fr_auto] lg:justify-center lg:gap-x-8">
        <div className="lg:col-start-1 lg:row-start-1">
          <PlayerClock
            playerName="NeuroThink bot"
            remainingMilliseconds={getRemainingMilliseconds(gameState, botColor, currentTime)}
            isActive={activeColor === botColor && !result}
          />
        </div>
        <div className="mx-auto w-full max-w-[calc(100dvh-17rem)] min-w-0 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:max-w-none">
          <GameBoard
            gameState={gameState}
            onMove={gameSession.submitMove}
            onCancelQueuedMove={gameSession.cancelQueuedMove}
          />
        </div>
        <div className="lg:col-start-1 lg:row-start-3">
          <PlayerClock
            playerName={playerName}
            remainingMilliseconds={getRemainingMilliseconds(gameState, playerColor, currentTime)}
            isActive={activeColor === playerColor && !result}
          />
        </div>
        <div className="lg:col-start-1 lg:row-start-2 lg:self-center">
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
        <div className="lg:col-start-3 lg:row-span-3 lg:row-start-1">
          <MoveHistory playedMoves={playedMoves} isOpen={isHistoryOpen} onToggle={onToggleHistory} />
        </div>
        <p aria-live="polite" className="sr-only">
          {lastMove && `${activeColor === playerColor ? 'Bot' : 'You'} played ${lastMove.notation}`}
        </p>
      </main>
    </div>
  )
}

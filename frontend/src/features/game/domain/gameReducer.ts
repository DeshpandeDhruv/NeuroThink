import { findBoardResult, hasMatingMaterial, initialPosition, replayMoves, tryMove } from './chessRules'
import { getRemainingMilliseconds } from './clock'
import { getOppositeColor, type GameState, type MoveInput, type PlayerColor, type TimeControl } from './gameTypes'

export const movesBetweenDrawOffers = 10

export type GameAction =
  | { type: 'movePlayed'; move: MoveInput; playedAt: number }
  | { type: 'moveQueued'; move: MoveInput | null }
  | { type: 'clockChecked'; checkedAt: number }
  | { type: 'playerResigned'; color: PlayerColor }
  | { type: 'drawOffered' }
  | { type: 'drawAccepted' }
  | { type: 'drawDeclined' }

export function createInitialGameState(playerColor: PlayerColor, timeControl: TimeControl): GameState {
  const { initialMilliseconds } = timeControl
  return {
    playerColor,
    timeControl,
    position: initialPosition,
    playedMoves: [],
    activeColor: 'white',
    remainingMilliseconds: { white: initialMilliseconds, black: initialMilliseconds },
    clockStartedAt: null,
    drawOfferStatus: 'available',
    drawDeclinedAtMoveCount: 0,
    queuedMove: null,
    result: null,
  }
}

function endGameOnTimeout(gameState: GameState): GameState {
  const { activeColor, position } = gameState
  const opponentColor = getOppositeColor(activeColor)
  const canOpponentWin = hasMatingMaterial(position, opponentColor)
  return {
    ...gameState,
    remainingMilliseconds: { ...gameState.remainingMilliseconds, [activeColor]: 0 },
    clockStartedAt: null,
    queuedMove: null,
    result: canOpponentWin
      ? { winner: opponentColor, reason: 'timeout' }
      : { winner: null, reason: 'timeoutWithoutMatingMaterial' },
  }
}

function playMove(gameState: GameState, move: MoveInput, playedAt: number): GameState {
  const { activeColor, clockStartedAt, timeControl } = gameState
  const remainingMilliseconds = getRemainingMilliseconds(gameState, activeColor, playedAt)
  if (remainingMilliseconds <= 0) return endGameOnTimeout(gameState)

  const chess = replayMoves(gameState.playedMoves)
  const playedMove = tryMove(chess, move)
  if (!playedMove) return gameState

  const playedMoves = [...gameState.playedMoves, playedMove]
  const result = findBoardResult(chess)
  const incrementMilliseconds = clockStartedAt === null ? 0 : timeControl.incrementMilliseconds
  const canOfferDrawAgain =
    gameState.drawOfferStatus === 'declined' &&
    playedMoves.length - gameState.drawDeclinedAtMoveCount >= movesBetweenDrawOffers

  return {
    ...gameState,
    position: chess.fen(),
    playedMoves,
    activeColor: getOppositeColor(activeColor),
    remainingMilliseconds: {
      ...gameState.remainingMilliseconds,
      [activeColor]: remainingMilliseconds + incrementMilliseconds,
    },
    clockStartedAt: result ? null : playedAt,
    drawOfferStatus: canOfferDrawAgain ? 'available' : gameState.drawOfferStatus,
    queuedMove: result || activeColor === gameState.playerColor ? null : gameState.queuedMove,
    result,
  }
}

function endGame(gameState: GameState, result: GameState['result']): GameState {
  return { ...gameState, clockStartedAt: null, queuedMove: null, result }
}

export function gameReducer(gameState: GameState, action: GameAction): GameState {
  if (gameState.result) return gameState

  switch (action.type) {
    case 'movePlayed':
      return playMove(gameState, action.move, action.playedAt)
    case 'moveQueued':
      return { ...gameState, queuedMove: action.move }
    case 'clockChecked':
      return getRemainingMilliseconds(gameState, gameState.activeColor, action.checkedAt) <= 0
        ? endGameOnTimeout(gameState)
        : gameState
    case 'playerResigned':
      return endGame(gameState, { winner: getOppositeColor(action.color), reason: 'resignation' })
    case 'drawOffered':
      return gameState.drawOfferStatus === 'available' ? { ...gameState, drawOfferStatus: 'pending' } : gameState
    case 'drawAccepted':
      return gameState.drawOfferStatus === 'pending'
        ? endGame(gameState, { winner: null, reason: 'agreement' })
        : gameState
    case 'drawDeclined':
      return gameState.drawOfferStatus === 'pending'
        ? { ...gameState, drawOfferStatus: 'declined', drawDeclinedAtMoveCount: gameState.playedMoves.length }
        : gameState
  }
}

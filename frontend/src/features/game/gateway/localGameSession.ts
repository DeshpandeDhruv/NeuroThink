import { getRemainingMilliseconds } from '../domain/clock'
import { createInitialGameState, gameReducer, type GameAction } from '../domain/gameReducer'
import type { MoveInput } from '../domain/gameTypes'
import type { CreateGameSession } from './gameSession'
import { choosePlaceholderMove, shouldAcceptDraw } from './placeholderBot'

const minimumThinkingMilliseconds = 500
const additionalThinkingMilliseconds = 900
const maximumClockShareForThinking = 0.05
const drawResponseMilliseconds = 900

type Timer = ReturnType<typeof setTimeout>

export const createLocalGameSession: CreateGameSession = ({ playerColor, timeControl }) => {
  let gameState = createInitialGameState(playerColor, timeControl)
  let clockTimer: Timer | undefined
  let botMoveTimer: Timer | undefined
  let drawResponseTimer: Timer | undefined
  const listeners = new Set<() => void>()

  const isPlayerTurn = () => gameState.activeColor === playerColor

  const clearTimers = () => {
    clearTimeout(clockTimer)
    clearTimeout(botMoveTimer)
    clearTimeout(drawResponseTimer)
  }

  const scheduleClockCheck = () => {
    clearTimeout(clockTimer)
    if (gameState.result || gameState.clockStartedAt === null) return
    const remainingMilliseconds = getRemainingMilliseconds(gameState, gameState.activeColor, Date.now())
    clockTimer = setTimeout(() => dispatch({ type: 'clockChecked', checkedAt: Date.now() }), remainingMilliseconds)
  }

  const dispatch = (action: GameAction) => {
    const previousGameState = gameState
    gameState = gameReducer(gameState, action)
    if (gameState.result) clearTimers()
    else scheduleClockCheck()
    if (gameState !== previousGameState) listeners.forEach((notifyListener) => notifyListener())
  }

  const playQueuedMove = () => {
    const { queuedMove } = gameState
    if (!queuedMove || !isPlayerTurn()) return
    dispatch({ type: 'moveQueued', move: null })
    submitMove(queuedMove)
  }

  const playBotMove = () => {
    const botMove = choosePlaceholderMove(gameState.position, Math.random)
    if (!botMove) return
    dispatch({ type: 'movePlayed', move: botMove, playedAt: Date.now() })
    playQueuedMove()
  }

  const scheduleBotMove = () => {
    clearTimeout(botMoveTimer)
    if (gameState.result || isPlayerTurn()) return
    const preferredMilliseconds = minimumThinkingMilliseconds + Math.random() * additionalThinkingMilliseconds
    const remainingMilliseconds = getRemainingMilliseconds(gameState, gameState.activeColor, Date.now())
    const thinkingMilliseconds = Math.min(preferredMilliseconds, remainingMilliseconds * maximumClockShareForThinking)
    botMoveTimer = setTimeout(playBotMove, thinkingMilliseconds)
  }

  const submitMove = (move: MoveInput) => {
    if (!isPlayerTurn()) {
      dispatch({ type: 'moveQueued', move })
      return
    }
    dispatch({ type: 'movePlayed', move, playedAt: Date.now() })
    scheduleBotMove()
  }

  const respondToDrawOffer = () => dispatch({ type: shouldAcceptDraw(gameState) ? 'drawAccepted' : 'drawDeclined' })

  return {
    getGameState: () => gameState,
    subscribe: (notifyListener) => {
      listeners.add(notifyListener)
      return () => listeners.delete(notifyListener)
    },
    start: () => {
      scheduleClockCheck()
      scheduleBotMove()
    },
    stop: clearTimers,
    submitMove,
    cancelQueuedMove: () => dispatch({ type: 'moveQueued', move: null }),
    resign: () => dispatch({ type: 'playerResigned', color: playerColor }),
    offerDraw: () => {
      if (gameState.drawOfferStatus !== 'available') return
      dispatch({ type: 'drawOffered' })
      if (!gameState.result) drawResponseTimer = setTimeout(respondToDrawOffer, drawResponseMilliseconds)
    },
  }
}

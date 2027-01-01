import type { GameState, MoveInput, PlayerColor, TimeControl } from '../domain/gameTypes'

export type GameSettings = { playerColor: PlayerColor; timeControl: TimeControl }

export type GameSession = {
  getGameState: () => GameState
  subscribe: (notifyListener: () => void) => () => void
  start: () => void
  stop: () => void
  submitMove: (move: MoveInput) => void
  cancelQueuedMove: () => void
  resign: () => void
  offerDraw: () => void
}

export type CreateGameSession = (gameSettings: GameSettings) => GameSession

import { useEffect, useState, useSyncExternalStore } from 'react'
import type { CreateGameSession, GameSettings } from '../gateway/gameSession'

export function useGameSession(createGameSession: CreateGameSession, gameSettings: GameSettings) {
  const [gameSession] = useState(() => createGameSession(gameSettings))
  const gameState = useSyncExternalStore(gameSession.subscribe, gameSession.getGameState)

  useEffect(() => {
    gameSession.start()
    return gameSession.stop
  }, [gameSession])

  return { gameSession, gameState }
}

import type { GameState, PlayerColor } from './gameTypes'

const tenthsThresholdMilliseconds = 20_000

export function getRemainingMilliseconds(gameState: GameState, color: PlayerColor, currentTime: number): number {
  const storedMilliseconds = gameState.remainingMilliseconds[color]
  const isClockRunning = gameState.clockStartedAt !== null && gameState.activeColor === color && !gameState.result
  if (!isClockRunning || gameState.clockStartedAt === null) return storedMilliseconds
  const elapsedMilliseconds = Math.max(0, currentTime - gameState.clockStartedAt)
  return Math.max(0, storedMilliseconds - elapsedMilliseconds)
}

export function formatClock(remainingMilliseconds: number): string {
  if (remainingMilliseconds < tenthsThresholdMilliseconds) {
    const totalTenths = Math.ceil(remainingMilliseconds / 100)
    return `0:${String(Math.floor(totalTenths / 10)).padStart(2, '0')}.${totalTenths % 10}`
  }
  const totalSeconds = Math.ceil(remainingMilliseconds / 1_000)
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`
}

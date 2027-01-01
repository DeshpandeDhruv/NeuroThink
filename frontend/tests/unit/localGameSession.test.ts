import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { findTimeControl } from '@/features/game/domain/timeControls'
import type { PlayerColor } from '@/features/game/domain/gameTypes'
import { createLocalGameSession } from '@/features/game/gateway/localGameSession'

const createStartedSession = (playerColor: PlayerColor = 'white') => {
  const timeControl = findTimeControl('1-0')
  if (!timeControl) throw new Error('Missing time control')
  const gameSession = createLocalGameSession({ playerColor, timeControl })
  gameSession.start()
  return gameSession
}

describe('createLocalGameSession', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('answers the player with a bot move', () => {
    const gameSession = createStartedSession()
    gameSession.submitMove({ from: 'e2', to: 'e4' })
    vi.advanceTimersByTime(2_000)
    expect(gameSession.getGameState().playedMoves).toHaveLength(2)
  })

  it('opens the game when the bot has white', () => {
    const gameSession = createStartedSession('black')
    vi.advanceTimersByTime(2_000)
    expect(gameSession.getGameState().playedMoves).toHaveLength(1)
  })

  it('plays one bot move after being stopped and restarted', () => {
    const gameSession = createStartedSession('black')
    gameSession.stop()
    gameSession.start()
    vi.advanceTimersByTime(3_000)
    expect(gameSession.getGameState().playedMoves).toHaveLength(1)
  })

  it('plays a queued move as soon as the bot has moved', () => {
    const gameSession = createStartedSession()
    gameSession.submitMove({ from: 'a2', to: 'a3' })
    gameSession.submitMove({ from: 'h2', to: 'h3' })
    expect(gameSession.getGameState().queuedMove).not.toBeNull()
    vi.advanceTimersByTime(1_450)
    expect(gameSession.getGameState().playedMoves[2]?.notation).toBe('h3')
    expect(gameSession.getGameState().queuedMove).toBeNull()
  })

  it('drops an illegal queued move', () => {
    const gameSession = createStartedSession()
    gameSession.submitMove({ from: 'a2', to: 'a3' })
    gameSession.submitMove({ from: 'h2', to: 'h7' })
    vi.advanceTimersByTime(3_000)
    expect(gameSession.getGameState().playedMoves).toHaveLength(2)
    expect(gameSession.getGameState().queuedMove).toBeNull()
  })

  it('ends on time when the player stops moving', () => {
    const gameSession = createStartedSession()
    gameSession.submitMove({ from: 'e2', to: 'e4' })
    vi.advanceTimersByTime(65_000)
    expect(gameSession.getGameState().result).toEqual({ winner: 'black', reason: 'timeout' })
  })

  it('declines an early draw offer', () => {
    const gameSession = createStartedSession()
    gameSession.offerDraw()
    expect(gameSession.getGameState().drawOfferStatus).toBe('pending')
    vi.advanceTimersByTime(1_000)
    expect(gameSession.getGameState().drawOfferStatus).toBe('declined')
  })

  it('does nothing more after resignation', () => {
    const gameSession = createStartedSession()
    gameSession.submitMove({ from: 'e2', to: 'e4' })
    gameSession.resign()
    vi.advanceTimersByTime(5_000)
    expect(gameSession.getGameState().playedMoves).toHaveLength(1)
    expect(vi.getTimerCount()).toBe(0)
  })
})

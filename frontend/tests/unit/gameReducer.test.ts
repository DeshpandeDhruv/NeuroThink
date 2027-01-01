import type { Square } from 'chess.js'
import { describe, expect, it } from 'vitest'
import { createInitialGameState, gameReducer, movesBetweenDrawOffers } from '@/features/game/domain/gameReducer'
import type { GameState, MoveInput, TimeControl } from '@/features/game/domain/gameTypes'

const timeControl: TimeControl = { id: '3-2', label: '3 + 2', initialMilliseconds: 180_000, incrementMilliseconds: 2_000 }

const parseMove = (moveText: string): MoveInput => ({
  from: moveText.slice(0, 2) as Square,
  to: moveText.slice(2, 4) as Square,
  promotion: moveText[4] as MoveInput['promotion'],
})

const playMoves = (moveTexts: string, gameState: GameState = createInitialGameState('white', timeControl)) =>
  moveTexts
    .split(' ')
    .reduce(
      (currentState, moveText) =>
        gameReducer(currentState, { type: 'movePlayed', move: parseMove(moveText), playedAt: 1_000 }),
      gameState,
    )

describe('gameReducer', () => {
  it('starts the clock on the first move without charging time or adding an increment', () => {
    const gameState = playMoves('e2e4')
    expect(gameState.clockStartedAt).toBe(1_000)
    expect(gameState.activeColor).toBe('black')
    expect(gameState.remainingMilliseconds).toEqual({ white: 180_000, black: 180_000 })
  })

  it('charges elapsed time and adds the increment', () => {
    const gameState = gameReducer(playMoves('e2e4'), { type: 'movePlayed', move: parseMove('e7e5'), playedAt: 6_000 })
    expect(gameState.remainingMilliseconds.black).toBe(177_000)
  })

  it('ignores illegal moves', () => {
    const gameState = createInitialGameState('white', timeControl)
    expect(playMoves('e2e5', gameState)).toBe(gameState)
  })

  it('detects checkmate and stops accepting moves', () => {
    const gameState = playMoves('f2f3 e7e5 g2g4 d8h4')
    expect(gameState.result).toEqual({ winner: 'black', reason: 'checkmate' })
    expect(gameState.clockStartedAt).toBeNull()
    expect(playMoves('a2a3', gameState)).toBe(gameState)
  })

  it('detects stalemate', () => {
    const gameState = playMoves(
      'e2e3 a7a5 d1h5 a8a6 h5a5 h7h5 h2h4 a6h6 a5c7 f7f6 c7d7 e8f7 d7b7 d8d3 b7b8 d3h7 b8c8 f7g6 c8e6',
    )
    expect(gameState.result).toEqual({ winner: null, reason: 'stalemate' })
  })

  it('detects threefold repetition', () => {
    const gameState = playMoves('g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8')
    expect(gameState.result).toEqual({ winner: null, reason: 'repetition' })
  })

  it('handles castling, en passant and promotion', () => {
    expect(playMoves('e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1').playedMoves.at(-1)?.notation).toBe('O-O')
    expect(playMoves('e2e4 a7a6 e4e5 d7d5 e5d6').playedMoves.at(-1)?.notation).toBe('exd6')
    expect(playMoves('a2a4 b7b5 a4b5 a7a6 b5a6 b8c6 a6a7 a8b8 a7b8n').playedMoves.at(-1)?.promotion).toBe('n')
  })

  it('ends the game when a clock runs out', () => {
    const gameState = gameReducer(playMoves('e2e4'), { type: 'clockChecked', checkedAt: 181_000 })
    expect(gameState.result).toEqual({ winner: 'white', reason: 'timeout' })
    expect(gameState.remainingMilliseconds.black).toBe(0)
  })

  it('rejects a move made after time ran out', () => {
    const gameState = gameReducer(playMoves('e2e4'), { type: 'movePlayed', move: parseMove('e7e5'), playedAt: 181_001 })
    expect(gameState.result?.reason).toBe('timeout')
    expect(gameState.playedMoves).toHaveLength(1)
  })

  it('draws on timeout when the opponent cannot checkmate', () => {
    const gameState: GameState = {
      ...createInitialGameState('white', timeControl),
      position: '4k3/8/8/8/8/8/4P3/4K1N1 b - - 0 1',
      activeColor: 'white',
      clockStartedAt: 0,
    }
    expect(gameReducer(gameState, { type: 'clockChecked', checkedAt: 180_000 }).result).toEqual({
      winner: null,
      reason: 'timeoutWithoutMatingMaterial',
    })
  })

  it('awards the game to the opponent on resignation', () => {
    const gameState = gameReducer(playMoves('e2e4'), { type: 'playerResigned', color: 'white' })
    expect(gameState.result).toEqual({ winner: 'black', reason: 'resignation' })
  })

  it('accepts a draw only after an offer', () => {
    const gameState = playMoves('e2e4')
    expect(gameReducer(gameState, { type: 'drawAccepted' })).toBe(gameState)
    const offeredState = gameReducer(gameState, { type: 'drawOffered' })
    expect(gameReducer(offeredState, { type: 'drawAccepted' }).result).toEqual({ winner: null, reason: 'agreement' })
  })

  it('allows another draw offer only after enough moves', () => {
    const offeredState = gameReducer(createInitialGameState('white', timeControl), { type: 'drawOffered' })
    const declinedState = gameReducer(offeredState, { type: 'drawDeclined' })
    const moveTexts = 'a2a3 a7a6 b2b3 b7b6 c2c3 c7c6 d2d3 d7d6 e2e3 e7e6'.split(' ')
    expect(moveTexts).toHaveLength(movesBetweenDrawOffers)
    expect(playMoves(moveTexts.slice(0, -1).join(' '), declinedState).drawOfferStatus).toBe('declined')
    expect(playMoves(moveTexts.join(' '), declinedState).drawOfferStatus).toBe('available')
  })
})

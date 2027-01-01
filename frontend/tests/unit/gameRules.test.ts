import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import { formatClock } from '@/features/game/domain/clock'
import { createInitialGameState } from '@/features/game/domain/gameReducer'
import { describeGameResult } from '@/features/game/domain/resultText'
import { findTimeControl, timeControls } from '@/features/game/domain/timeControls'
import { choosePlaceholderMove, shouldAcceptDraw } from '@/features/game/gateway/placeholderBot'
import { featuredGameNotation, listFeaturedPositions } from '@/features/home/featuredGame'

describe('formatClock', () => {
  it.each([
    [600_000, '10:00'],
    [599_001, '10:00'],
    [61_000, '1:01'],
    [20_000, '0:20'],
    [9_950, '0:10.0'],
    [1_200, '0:01.2'],
    [0, '0:00.0'],
  ])('formats %i milliseconds as %s', (remainingMilliseconds, expectedText) => {
    expect(formatClock(remainingMilliseconds)).toBe(expectedText)
  })
})

describe('time controls', () => {
  it('have unique ids and reject unknown ids', () => {
    expect(new Set(timeControls.map(({ id }) => id)).size).toBe(timeControls.length)
    expect(findTimeControl('7-7')).toBeUndefined()
    expect(findTimeControl(null)).toBeUndefined()
  })
})

describe('placeholder bot', () => {
  it('takes a checkmate in one', () => {
    const position = '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1'
    expect(choosePlaceholderMove(position, () => 0.99)).toMatchObject({ from: 'a1', to: 'a8' })
  })

  it('returns nothing when no legal move exists', () => {
    expect(choosePlaceholderMove('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', () => 0)).toBeNull()
  })

  it('accepts a draw late in a game it is not winning', () => {
    const timeControl = timeControls[0]
    if (!timeControl) throw new Error('Missing time control')
    const playedMoves = Array.from({ length: 30 }, () => ({ from: 'a2', to: 'a3', notation: 'a3' }) as const)
    const gameState = { ...createInitialGameState('white', timeControl), playedMoves }
    expect(shouldAcceptDraw(gameState)).toBe(true)
    expect(shouldAcceptDraw({ ...gameState, position: '3qk3/8/8/8/8/8/8/4K3 w - - 0 1' })).toBe(false)
  })
})

describe('result text', () => {
  it('names the winner from the player’s side', () => {
    expect(describeGameResult({ winner: 'white', reason: 'checkmate' }, 'white').headline).toBe('You won')
    expect(describeGameResult({ winner: 'white', reason: 'checkmate' }, 'black').headline).toBe('Bot won')
    expect(describeGameResult({ winner: null, reason: 'stalemate' }, 'black').headline).toBe('Draw')
  })
})

describe('featured game', () => {
  it('contains only legal moves', () => {
    const featuredPositions = listFeaturedPositions()
    expect(featuredPositions).toHaveLength(featuredGameNotation.split(' ').length + 1)
    expect(new Chess(featuredPositions.at(-1)?.position).turn()).toBe('b')
    expect(featuredPositions.at(-1)?.moveLabel).toBe('117. Rd3')
  })
})

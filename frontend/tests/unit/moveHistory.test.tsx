import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MoveHistory } from '@/features/game/components/MoveHistory'
import type { PlayedMove } from '@/features/game/domain/gameTypes'
import { listMoveRows } from '@/features/game/domain/moveHistory'

const createMoves = (...notations: string[]): PlayedMove[] =>
  notations.map((notation) => ({ from: 'a1', to: 'a2', notation }))

describe('listMoveRows', () => {
  it('pairs white and black moves', () => {
    expect(listMoveRows([])).toEqual([])
    expect(listMoveRows(createMoves('e4', 'e5', 'Nf3'))).toEqual([
      { moveNumber: 1, whiteNotation: 'e4', blackNotation: 'e5' },
      { moveNumber: 2, whiteNotation: 'Nf3', blackNotation: null },
    ])
  })
})

describe('MoveHistory', () => {
  const renderHistory = (playedMoves: PlayedMove[]) => (
    <MoveHistory playedMoves={playedMoves} isOpen onToggle={vi.fn()} />
  )

  it('follows new moves unless the reader has scrolled up', () => {
    const { rerender } = render(renderHistory(createMoves('e4')))
    const scrollArea = screen.getByRole('region', { name: 'Moves played' })
    Object.defineProperty(scrollArea, 'scrollHeight', { value: 400 })
    Object.defineProperty(scrollArea, 'clientHeight', { value: 200 })

    rerender(renderHistory(createMoves('e4', 'e5')))
    expect(scrollArea.scrollTop).toBe(400)

    scrollArea.scrollTop = 50
    fireEvent.scroll(scrollArea)
    rerender(renderHistory(createMoves('e4', 'e5', 'Nf3')))
    expect(scrollArea.scrollTop).toBe(50)
  })
})

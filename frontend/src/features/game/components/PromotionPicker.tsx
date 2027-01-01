import { useEffect, useRef } from 'react'
import type { PieceSymbol } from 'chess.js'
import type { PlayerColor } from '../domain/gameTypes'
import { boardTheme } from './boardTheme'

type PromotionPickerProps = {
  playerColor: PlayerColor
  onChoose: (promotion: PieceSymbol) => void
  onCancel: () => void
}

const promotionChoices: { symbol: PieceSymbol; name: string }[] = [
  { symbol: 'q', name: 'Queen' },
  { symbol: 'r', name: 'Rook' },
  { symbol: 'b', name: 'Bishop' },
  { symbol: 'n', name: 'Knight' },
]

export function PromotionPicker({ playerColor, onChoose, onCancel }: PromotionPickerProps) {
  const dialogReference = useRef<HTMLDialogElement>(null)
  const piecePrefix = playerColor === 'white' ? 'w' : 'b'

  useEffect(() => {
    dialogReference.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialogReference}
      onCancel={onCancel}
      onClick={(event) => event.target === event.currentTarget && onCancel()}
      aria-label="Choose a piece for your pawn"
      className="m-auto rounded-2xl bg-board-light backdrop:bg-canvas/60"
    >
      <div className="flex gap-1 p-2">
        {promotionChoices.map(({ symbol, name }) => (
          <button
            key={symbol}
            type="button"
            aria-label={name}
            onClick={() => onChoose(symbol)}
            className="size-16 rounded-xl hover:bg-accent"
          >
            {boardTheme.pieces?.[`${piecePrefix}${symbol.toUpperCase()}`]?.()}
          </button>
        ))}
      </div>
    </dialog>
  )
}

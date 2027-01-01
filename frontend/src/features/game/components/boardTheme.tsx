import { defaultPieces, type ChessboardOptions } from 'react-chessboard'

const whitePieceColor = 'var(--color-piece-white)'
const blackPieceColor = 'var(--color-piece-black)'

const gamePieces = Object.fromEntries(
  Object.entries(defaultPieces).map(([pieceType, renderPiece]) => [
    pieceType,
    () => renderPiece({ fill: pieceType.startsWith('w') ? whitePieceColor : blackPieceColor }),
  ]),
)

export const boardTheme: ChessboardOptions = {
  pieces: gamePieces,
  lightSquareStyle: { backgroundColor: 'var(--color-board-light)' },
  darkSquareStyle: { backgroundColor: 'var(--color-board-dark)' },
  lightSquareNotationStyle: { color: 'var(--color-board-deep)' },
  darkSquareNotationStyle: { color: 'var(--color-piece-white)' },
  dropSquareStyle: { boxShadow: 'inset 0 0 0 4px var(--color-piece-white)' },
  boardStyle: { borderRadius: 12, overflow: 'hidden' },
}

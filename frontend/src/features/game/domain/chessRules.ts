import { Chess, type PieceSymbol, type Square } from 'chess.js'
import { getOppositeColor, type GameResult, type MoveInput, type PlayedMove, type PlayerColor } from './gameTypes'

export const initialPosition = new Chess().fen()

const pieceValues: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }

const getColorSymbol = (color: PlayerColor) => (color === 'white' ? 'w' : 'b')

const listPieces = (position: string) => new Chess(position).board().flat().filter((piece) => piece !== null)

export function replayMoves(playedMoves: MoveInput[]): Chess {
  const chess = new Chess()
  playedMoves.forEach(({ from, to, promotion }) => chess.move({ from, to, promotion }))
  return chess
}

export function tryMove(chess: Chess, { from, to, promotion }: MoveInput): PlayedMove | null {
  try {
    const move = chess.move({ from, to, promotion })
    return { from: move.from, to: move.to, promotion: move.promotion, notation: move.san }
  } catch {
    return null
  }
}

export function findBoardResult(chess: Chess): GameResult | null {
  const activeColor: PlayerColor = chess.turn() === 'w' ? 'white' : 'black'
  if (chess.isCheckmate()) return { winner: getOppositeColor(activeColor), reason: 'checkmate' }
  if (chess.isStalemate()) return { winner: null, reason: 'stalemate' }
  if (chess.isInsufficientMaterial()) return { winner: null, reason: 'insufficientMaterial' }
  if (chess.isThreefoldRepetition()) return { winner: null, reason: 'repetition' }
  if (chess.isDrawByFiftyMoves()) return { winner: null, reason: 'fiftyMoveRule' }
  return null
}

export function hasMatingMaterial(position: string, color: PlayerColor): boolean {
  const attackingPieces = listPieces(position).filter(
    (piece) => piece.color === getColorSymbol(color) && piece.type !== 'k',
  )
  const hasOnlyOneMinorPiece =
    attackingPieces.length === 1 && attackingPieces.every((piece) => piece.type === 'b' || piece.type === 'n')
  return attackingPieces.length > 0 && !hasOnlyOneMinorPiece
}

export function getMaterialBalance(position: string, color: PlayerColor): number {
  return listPieces(position).reduce((balance, piece) => {
    const pieceValue = pieceValues[piece.type]
    return piece.color === getColorSymbol(color) ? balance + pieceValue : balance - pieceValue
  }, 0)
}

export function listLegalTargets(position: string, from: Square): Square[] {
  return new Chess(position).moves({ square: from, verbose: true }).map((move) => move.to)
}

export function isPromotionMove(position: string, from: Square, to: Square): boolean {
  const isPawn = new Chess(position).get(from)?.type === 'p'
  return isPawn && (to.endsWith('8') || to.endsWith('1'))
}

export function findCheckedKingSquare(position: string): Square | null {
  const chess = new Chess(position)
  if (!chess.isCheck()) return null
  return chess.findPiece({ type: 'k', color: chess.turn() })[0] ?? null
}

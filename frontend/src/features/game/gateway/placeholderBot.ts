import { Chess } from 'chess.js'
import { getMaterialBalance } from '../domain/chessRules'
import type { GameState, MoveInput } from '../domain/gameTypes'
import { getOppositeColor } from '../domain/gameTypes'

const earliestDrawMoveCount = 20

export function choosePlaceholderMove(position: string, getRandomNumber: () => number): MoveInput | null {
  const legalMoves = new Chess(position).moves({ verbose: true })
  const checkmatingMove = legalMoves.find((move) => move.san.endsWith('#'))
  const capturingMoves = legalMoves.filter((move) => move.isCapture())
  const candidateMoves = capturingMoves.length > 0 ? capturingMoves : legalMoves
  const randomMove = candidateMoves[Math.floor(getRandomNumber() * candidateMoves.length)]
  const chosenMove = checkmatingMove ?? randomMove
  return chosenMove ? { from: chosenMove.from, to: chosenMove.to, promotion: chosenMove.promotion } : null
}

export function shouldAcceptDraw({ playedMoves, playerColor, position }: GameState): boolean {
  const isLateEnough = playedMoves.length >= earliestDrawMoveCount
  return isLateEnough && getMaterialBalance(position, getOppositeColor(playerColor)) <= 0
}

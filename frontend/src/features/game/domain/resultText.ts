import type { GameEndReason, GameResult, PlayerColor } from './gameTypes'

const reasonText: Record<GameEndReason, string> = {
  checkmate: 'by checkmate',
  timeout: 'on time',
  resignation: 'by resignation',
  agreement: 'by agreement',
  stalemate: 'by stalemate',
  repetition: 'by threefold repetition',
  fiftyMoveRule: 'by the fifty-move rule',
  insufficientMaterial: 'because neither side can checkmate',
  timeoutWithoutMatingMaterial: 'because time ran out with no way left to checkmate',
}

export function describeGameResult({ winner, reason }: GameResult, playerColor: PlayerColor) {
  const headline = winner === null ? 'Draw' : winner === playerColor ? 'You won' : 'Bot won'
  return { headline, explanation: reasonText[reason] }
}

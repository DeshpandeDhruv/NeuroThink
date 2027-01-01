import type { PieceSymbol, Square } from 'chess.js'

export type PlayerColor = 'white' | 'black'

export type TimeControl = {
  id: string
  label: string
  initialMilliseconds: number
  incrementMilliseconds: number
}

export type MoveInput = { from: Square; to: Square; promotion?: PieceSymbol }

export type PlayedMove = MoveInput & { notation: string }

export type GameEndReason =
  | 'checkmate'
  | 'timeout'
  | 'resignation'
  | 'agreement'
  | 'stalemate'
  | 'repetition'
  | 'fiftyMoveRule'
  | 'insufficientMaterial'
  | 'timeoutWithoutMatingMaterial'

export type GameResult = { winner: PlayerColor | null; reason: GameEndReason }

export type DrawOfferStatus = 'available' | 'pending' | 'declined'

export type GameState = {
  playerColor: PlayerColor
  timeControl: TimeControl
  position: string
  playedMoves: PlayedMove[]
  activeColor: PlayerColor
  remainingMilliseconds: Record<PlayerColor, number>
  clockStartedAt: number | null
  drawOfferStatus: DrawOfferStatus
  drawDeclinedAtMoveCount: number
  queuedMove: MoveInput | null
  result: GameResult | null
}

export const getOppositeColor = (color: PlayerColor): PlayerColor => (color === 'white' ? 'black' : 'white')

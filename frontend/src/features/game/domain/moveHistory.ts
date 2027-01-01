import type { PlayedMove } from './gameTypes'

export type MoveRow = { moveNumber: number; whiteNotation: string; blackNotation: string | null }

export function listMoveRows(playedMoves: PlayedMove[]): MoveRow[] {
  return playedMoves.flatMap((whiteMove, moveIndex) =>
    moveIndex % 2 === 0
      ? [
          {
            moveNumber: moveIndex / 2 + 1,
            whiteNotation: whiteMove.notation,
            blackNotation: playedMoves[moveIndex + 1]?.notation ?? null,
          },
        ]
      : [],
  )
}

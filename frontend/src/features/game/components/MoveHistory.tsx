import { useLayoutEffect, useRef } from 'react'
import type { PlayedMove } from '../domain/gameTypes'
import { listMoveRows } from '../domain/moveHistory'

type MoveHistoryProps = { playedMoves: PlayedMove[]; isOpen: boolean; onToggle: () => void }

const followDistancePixels = 8
const latestMoveClassName = 'rounded-lg bg-accent font-semibold text-accent-ink'

export function MoveHistory({ playedMoves, isOpen, onToggle }: MoveHistoryProps) {
  const scrollAreaReference = useRef<HTMLDivElement>(null)
  const isFollowingLatestMove = useRef(true)
  const moveRows = listMoveRows(playedMoves)
  const isWhiteMoveLatest = playedMoves.length % 2 === 1

  useLayoutEffect(() => {
    const scrollArea = scrollAreaReference.current
    if (scrollArea && isFollowingLatestMove.current) scrollArea.scrollTop = scrollArea.scrollHeight
  }, [playedMoves.length, isOpen])

  const updateFollowing = () => {
    const scrollArea = scrollAreaReference.current
    if (!scrollArea) return
    const distanceFromEnd = scrollArea.scrollHeight - scrollArea.scrollTop - scrollArea.clientHeight
    isFollowingLatestMove.current = distanceFromEnd <= followDistancePixels
  }

  const toggleHistory = () => {
    isFollowingLatestMove.current = true
    onToggle()
  }

  return (
    <section aria-label="Move history" className="overflow-hidden rounded-2xl bg-surface">
      <div className="flex items-center justify-between pl-4">
        <h2 className="font-semibold">Moves</h2>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={toggleHistory}
          className="min-h-11 px-4 text-sm font-semibold text-ink-muted hover:text-ink"
        >
          {isOpen ? 'Hide' : 'Show'}
        </button>
      </div>
      {isOpen && (
        <div
          ref={scrollAreaReference}
          onScroll={updateFollowing}
          tabIndex={0}
          role="region"
          aria-label="Moves played"
          className="h-50 overflow-y-auto overscroll-contain border-t border-line/40"
        >
          {moveRows.length === 0 ? (
            <p className="p-4 text-sm text-ink-muted">Moves appear here as you play.</p>
          ) : (
            <ol>
              {moveRows.map(({ moveNumber, whiteNotation, blackNotation }, rowIndex) => {
                const isLatestRow = rowIndex === moveRows.length - 1
                return (
                  <li key={moveNumber} className="grid h-10 grid-cols-[2rem_1fr_1fr] items-center gap-1 px-2">
                    <span className="text-right text-sm text-ink-muted">{moveNumber}.</span>
                    <span className={`px-2 py-1 ${isLatestRow && isWhiteMoveLatest ? latestMoveClassName : ''}`}>
                      {whiteNotation}
                    </span>
                    <span className={`px-2 py-1 ${isLatestRow && !isWhiteMoveLatest ? latestMoveClassName : ''}`}>
                      {blackNotation}
                    </span>
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      )}
    </section>
  )
}

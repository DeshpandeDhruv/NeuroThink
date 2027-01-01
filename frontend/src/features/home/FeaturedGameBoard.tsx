import { useEffect, useState } from 'react'
import { Chessboard } from 'react-chessboard'
import { boardTheme } from '@/features/game/components/boardTheme'
import { listFeaturedPositions } from './featuredGame'

const featuredPositions = listFeaturedPositions()
const firstShownPositionIndex = 40
const moveIntervalMilliseconds = 1_600
const finalPositionMilliseconds = 6_000

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function FeaturedGameBoard() {
  const [positionIndex, setPositionIndex] = useState(firstShownPositionIndex)
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())
  const featuredPosition = featuredPositions[positionIndex]
  const isFinalPosition = positionIndex === featuredPositions.length - 1

  useEffect(() => {
    if (!isPlaying) return
    const moveTimer = setTimeout(
      () => setPositionIndex((positionIndex + 1) % featuredPositions.length),
      isFinalPosition ? finalPositionMilliseconds : moveIntervalMilliseconds,
    )
    return () => clearTimeout(moveTimer)
  }, [isPlaying, positionIndex, isFinalPosition])

  return (
    <figure>
      <div inert>
        <Chessboard
          options={{
            ...boardTheme,
            id: 'featured-board',
            position: featuredPosition?.position,
            allowDragging: false,
            allowDrawingArrows: false,
            showNotation: false,
            animationDurationInMs: 300,
          }}
        />
      </div>
      <figcaption className="mt-4 flex items-start justify-between gap-6">
        <div>
          <p className="text-lg font-semibold">The Immortal Zugzwang</p>
          <p className="text-ink-muted">AlphaZero beats Stockfish, 2017</p>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <span className="text-right font-medium">
            {isFinalPosition ? '1-0' : featuredPosition?.moveLabel}
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="min-h-11 w-20 rounded-2xl bg-surface font-semibold hover:bg-line"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      </figcaption>
    </figure>
  )
}

import { useEffect, useState } from 'react'
import { Chessboard } from 'react-chessboard'
import { boardTheme } from '@/features/game/components/boardTheme'
import { listFeaturedPositions } from './featuredGame'

const featuredPositions = listFeaturedPositions()
const firstShownPositionIndex = 40
const moveIntervalMilliseconds = 1_800

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function FeaturedGameBoard() {
  const [positionIndex, setPositionIndex] = useState(firstShownPositionIndex)
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())
  const featuredPosition = featuredPositions[positionIndex]

  useEffect(() => {
    if (!isPlaying) return
    const moveTimer = setInterval(
      () => setPositionIndex((currentIndex) => (currentIndex + 1) % featuredPositions.length),
      moveIntervalMilliseconds,
    )
    return () => clearInterval(moveTimer)
  }, [isPlaying])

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
      <figcaption className="mt-2 flex items-center justify-between gap-4 text-sm text-ink-muted">
        <span>
          AlphaZero beats Stockfish, 2017. <span className="text-ink tabular-nums">{featuredPosition?.moveLabel}</span>
        </span>
        <button type="button" onClick={() => setIsPlaying(!isPlaying)} className="min-h-11 px-2 font-semibold text-ink">
          {isPlaying ? 'Pause' : 'Play'}
        </button>
      </figcaption>
    </figure>
  )
}

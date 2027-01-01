import { useMemo, useState, type CSSProperties } from 'react'
import type { PieceSymbol, Square } from 'chess.js'
import { Chessboard } from 'react-chessboard'
import { findCheckedKingSquare, isPromotionMove, listLegalTargets } from '../domain/chessRules'
import type { GameState, MoveInput } from '../domain/gameTypes'
import { boardTheme } from './boardTheme'
import { PromotionPicker } from './PromotionPicker'

type GameBoardProps = {
  gameState: GameState
  onMove: (move: MoveInput) => void
  onCancelQueuedMove: () => void
}

const lastMoveStyle: CSSProperties = { backgroundColor: 'color-mix(in srgb, var(--color-highlight) 60%, transparent)' }
const selectedStyle: CSSProperties = { backgroundColor: 'color-mix(in srgb, var(--color-highlight) 85%, transparent)' }
const queuedMoveStyle: CSSProperties = { backgroundColor: 'color-mix(in srgb, var(--color-queued-move) 75%, transparent)' }
const checkStyle: CSSProperties = { background: 'radial-gradient(circle, var(--color-check) 25%, transparent 75%)' }
const quietTargetStyle: CSSProperties = {
  backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--color-piece-black) 45%, transparent) 17%, transparent 18%)',
}
const captureTargetStyle: CSSProperties = {
  backgroundImage: 'radial-gradient(circle, transparent 62%, color-mix(in srgb, var(--color-piece-black) 45%, transparent) 63%)',
}

export function GameBoard({ gameState, onMove, onCancelQueuedMove }: GameBoardProps) {
  const { position, playerColor, activeColor, playedMoves, queuedMove, result } = gameState
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null)
  const [pendingPromotion, setPendingPromotion] = useState<MoveInput | null>(null)
  const isPlayerTurn = activeColor === playerColor
  const playerPiecePrefix = playerColor === 'white' ? 'w' : 'b'
  const lastMove = playedMoves.at(-1)

  const legalTargets = useMemo(
    () => (selectedSquare && isPlayerTurn && !result ? listLegalTargets(position, selectedSquare) : []),
    [selectedSquare, isPlayerTurn, result, position],
  )

  const squareStyles = useMemo(() => {
    const styles: Record<string, CSSProperties> = {}
    const addStyle = (square: Square | null | undefined, style: CSSProperties) => {
      if (square) styles[square] = { ...styles[square], ...style }
    }
    const occupiedSquares = listOccupiedSquares(position)
    addStyle(lastMove?.from, lastMoveStyle)
    addStyle(lastMove?.to, lastMoveStyle)
    addStyle(findCheckedKingSquare(position), checkStyle)
    addStyle(selectedSquare, selectedStyle)
    addStyle(queuedMove?.from, queuedMoveStyle)
    addStyle(queuedMove?.to, queuedMoveStyle)
    legalTargets.forEach((square) =>
      addStyle(square, occupiedSquares.has(square) ? captureTargetStyle : quietTargetStyle),
    )
    return styles
  }, [position, lastMove, selectedSquare, queuedMove, legalTargets])

  const requestMove = (from: Square, to: Square): boolean => {
    setSelectedSquare(null)
    if (result || from === to) return false
    const isPromotion = isPromotionMove(position, from, to)
    if (!isPlayerTurn) {
      onMove({ from, to, promotion: isPromotion ? 'q' : undefined })
      return false
    }
    if (!listLegalTargets(position, from).includes(to)) return false
    if (isPromotion) {
      setPendingPromotion({ from, to })
      return false
    }
    onMove({ from, to })
    return true
  }

  const selectOrMove = (square: Square, pieceType: string | undefined) => {
    if (result) return
    if (queuedMove) onCancelQueuedMove()
    if (square === selectedSquare) setSelectedSquare(null)
    else if (pieceType?.startsWith(playerPiecePrefix)) setSelectedSquare(square)
    else if (selectedSquare) requestMove(selectedSquare, square)
  }

  const choosePromotion = (promotion: PieceSymbol) => {
    if (pendingPromotion) onMove({ ...pendingPromotion, promotion })
    setPendingPromotion(null)
  }

  return (
    <div className="relative" data-testid="game-board" data-position={position}>
      <Chessboard
        options={{
          ...boardTheme,
          id: 'game-board',
          position,
          boardOrientation: playerColor,
          squareStyles,
          animationDurationInMs: 160,
          allowDragOffBoard: false,
          dragActivationDistance: 4,
          allowDragging: !result,
          canDragPiece: ({ piece }) => piece.pieceType.startsWith(playerPiecePrefix),
          onPieceDrag: ({ square }) => setSelectedSquare(square as Square | null),
          onPieceDragCancel: () => setSelectedSquare(null),
          onPieceDrop: ({ sourceSquare, targetSquare }) =>
            targetSquare ? requestMove(sourceSquare as Square, targetSquare as Square) : false,
          onSquareClick: ({ square, piece }) => selectOrMove(square as Square, piece?.pieceType),
        }}
      />
      {pendingPromotion && !result && (
        <PromotionPicker
          playerColor={playerColor}
          onChoose={choosePromotion}
          onCancel={() => setPendingPromotion(null)}
        />
      )}
    </div>
  )
}

function listOccupiedSquares(position: string): Set<Square> {
  const ranks = position.split(' ')[0]?.split('/') ?? []
  return new Set(
    ranks.flatMap((rank, rankIndex) => {
      const expandedRank = rank.replace(/\d/g, (emptyCount) => ' '.repeat(Number(emptyCount)))
      return [...expandedRank].flatMap((symbol, fileIndex) =>
        symbol === ' ' ? [] : [`${'abcdefgh'[fileIndex]}${8 - rankIndex}` as Square],
      )
    }),
  )
}

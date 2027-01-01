import { useState } from 'react'
import { Button } from '@/shared/ui/Button'
import type { DrawOfferStatus } from '../domain/gameTypes'

type GameControlsProps = { drawOfferStatus: DrawOfferStatus; onOfferDraw: () => void; onResign: () => void }

const drawOfferText: Record<DrawOfferStatus, string> = {
  available: '',
  pending: 'Draw offered. Waiting for the bot.',
  declined: 'The bot declined the draw. You can offer again in a few moves.',
}

export function GameControls({ drawOfferStatus, onOfferDraw, onResign }: GameControlsProps) {
  const [isConfirmingResignation, setIsConfirmingResignation] = useState(false)

  return (
    <div>
      {isConfirmingResignation ? (
        <div className="flex flex-wrap gap-3">
          <Button onClick={onResign}>Yes, resign</Button>
          <Button variant="secondary" onClick={() => setIsConfirmingResignation(false)}>
            Keep playing
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" disabled={drawOfferStatus !== 'available'} onClick={onOfferDraw}>
            Offer draw
          </Button>
          <Button variant="secondary" onClick={() => setIsConfirmingResignation(true)}>
            Resign
          </Button>
        </div>
      )}
      <p role="status" className="mt-3 lg:min-h-15 text-sm text-ink-muted">
        {drawOfferText[drawOfferStatus]}
      </p>
    </div>
  )
}

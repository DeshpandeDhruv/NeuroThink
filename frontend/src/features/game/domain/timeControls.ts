import type { TimeControl } from './gameTypes'

const createTimeControl = (minutes: number, incrementSeconds: number): TimeControl => ({
  id: `${minutes}-${incrementSeconds}`,
  label: incrementSeconds ? `${minutes} + ${incrementSeconds}` : `${minutes} min`,
  initialMilliseconds: minutes * 60_000,
  incrementMilliseconds: incrementSeconds * 1_000,
})

export const timeControls: TimeControl[] = [
  createTimeControl(1, 0),
  createTimeControl(3, 2),
  createTimeControl(5, 0),
  createTimeControl(10, 0),
  createTimeControl(15, 10),
  createTimeControl(30, 0),
]

export const findTimeControl = (timeControlId: string | null): TimeControl | undefined =>
  timeControls.find((timeControl) => timeControl.id === timeControlId)

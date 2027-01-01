import type { TimeControl } from './gameTypes'

const createTimeControl = (minutes: number, incrementSeconds: number): TimeControl => ({
  id: `${minutes}-${incrementSeconds}`,
  label: incrementSeconds ? `${minutes} + ${incrementSeconds}` : `${minutes} min`,
  initialMilliseconds: minutes * 60_000,
  incrementMilliseconds: incrementSeconds * 1_000,
})

export const timeControlGroups: { name: string; timeControls: TimeControl[] }[] = [
  { name: 'Bullet', timeControls: [createTimeControl(1, 0), createTimeControl(2, 1)] },
  { name: 'Blitz', timeControls: [createTimeControl(3, 2), createTimeControl(5, 0)] },
  { name: 'Rapid', timeControls: [createTimeControl(10, 0), createTimeControl(15, 10)] },
]

export const defaultTimeControl = createTimeControl(10, 0)

export const timeControls: TimeControl[] = timeControlGroups.flatMap((group) => group.timeControls)

export const findTimeControl = (timeControlId: string | null): TimeControl | undefined =>
  timeControls.find((timeControl) => timeControl.id === timeControlId)

import type { PlayerColor } from '@/features/game/domain/gameTypes'

export type ColorPreference = PlayerColor | 'random'

export const colorPreferences: { value: ColorPreference; label: string }[] = [
  { value: 'white', label: 'White' },
  { value: 'random', label: 'Random' },
  { value: 'black', label: 'Black' },
]

export const resolveColorPreference = (colorPreference: ColorPreference): PlayerColor =>
  colorPreference === 'random' ? (Math.random() < 0.5 ? 'white' : 'black') : colorPreference

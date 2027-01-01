type ChoiceButtonProps = {
  groupName: string
  value: string
  label: string
  isSelected: boolean
  onSelect: () => void
}

export function ChoiceButton({ groupName, value, label, isSelected, onSelect }: ChoiceButtonProps) {
  return (
    <label className="flex min-h-14 flex-1 cursor-pointer items-center justify-center rounded-2xl bg-surface px-3 text-lg font-semibold whitespace-nowrap transition-colors hover:bg-line has-checked:bg-ink has-checked:text-canvas has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
      <input
        type="radio"
        name={groupName}
        value={value}
        checked={isSelected}
        onChange={onSelect}
        className="sr-only"
      />
      {label}
    </label>
  )
}

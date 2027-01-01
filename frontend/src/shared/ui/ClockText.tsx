export function ClockText({ clockText }: { clockText: string }) {
  const [minutes, seconds] = clockText.split(':')

  return (
    <span className="tabular-nums">
      {minutes}
      <span className="proportional-nums">:</span>
      {seconds}
    </span>
  )
}

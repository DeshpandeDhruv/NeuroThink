import type { InputHTMLAttributes } from 'react'

type AuthFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string }

export function AuthField({ label, ...inputAttributes }: AuthFieldProps) {
  return (
    <label className="block cursor-text rounded-2xl border-2 border-transparent bg-surface px-5 pt-2.5 pb-2 transition-colors hover:border-line focus-within:border-accent hover:focus-within:border-accent">
      <span className="block text-sm font-semibold text-ink-muted">{label}</span>
      <input className="block h-8 w-full bg-transparent text-lg text-ink focus-visible:outline-none!" {...inputAttributes} />
    </label>
  )
}

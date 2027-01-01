import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }

const variantClassNames: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover',
  secondary: 'border border-line text-ink hover:bg-surface',
}

export function Button({ variant = 'primary', type = 'button', className = '', ...buttonAttributes }: ButtonProps) {
  return (
    <button
      type={type}
      className={`min-h-11 rounded-md px-5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantClassNames[variant]} ${className}`}
      {...buttonAttributes}
    />
  )
}

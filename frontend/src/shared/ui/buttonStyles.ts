export type ButtonVariant = 'primary' | 'secondary'

const sharedClassName =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 font-bold transition-[background-color,box-shadow,translate] duration-100 not-disabled:active:translate-y-1 disabled:cursor-not-allowed disabled:opacity-50'

const variantClassNames: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-ink shadow-[0_4px_0_var(--color-accent-edge)] hover:bg-accent-hover not-disabled:active:shadow-none',
  secondary: 'bg-surface text-ink shadow-[0_4px_0_var(--color-line)] hover:bg-line not-disabled:active:shadow-none',
}

export const getButtonClassName = (variant: ButtonVariant): string => `${sharedClassName} ${variantClassNames[variant]}`

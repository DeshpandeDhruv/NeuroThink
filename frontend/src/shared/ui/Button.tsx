import type { ButtonHTMLAttributes } from 'react'
import { getButtonClassName, type ButtonVariant } from './buttonStyles'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }

export function Button({ variant = 'primary', type = 'button', className = '', ...buttonAttributes }: ButtonProps) {
  return <button type={type} className={`${getButtonClassName(variant)} ${className}`} {...buttonAttributes} />
}

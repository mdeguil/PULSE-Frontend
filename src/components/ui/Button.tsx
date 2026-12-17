import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean
  variant?: 'primary' | 'secondary'
}

const VARIANT_STYLES = {
  primary: 'bg-brand text-white shadow-[0_8px_18px_-6px_rgba(179,64,63,0.55)] hover:bg-brand-dark',
  secondary: 'border-2 border-brand bg-white text-brand hover:bg-surface',
}

export default function Button({ fullWidth = false, variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex h-11 cursor-pointer items-center justify-center gap-3 px-6 text-[15px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_STYLES[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    />
  )
}

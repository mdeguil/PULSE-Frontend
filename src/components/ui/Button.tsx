import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean
}

export default function Button({ fullWidth = false, className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex h-11 cursor-pointer items-center justify-center gap-3 bg-brand px-6 text-[15px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(179,64,63,0.55)] transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    />
  )
}

import type { ReactNode } from 'react'

export default function IconBox({ children, className = 'bg-surface' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`flex size-11 shrink-0 items-center justify-center text-ink ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </span>
  )
}

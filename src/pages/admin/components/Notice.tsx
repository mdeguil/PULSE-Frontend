import type { ReactNode } from 'react'

export default function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 bg-surface px-4 py-3.5 text-[14px] text-brand">
      <span className="flex size-[30px] shrink-0 items-center justify-center bg-white" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M12 3 5 6v5.5c0 4.3 2.9 7.8 7 9.5 4.1-1.7 7-5.2 7-9.5V6l-7-3Z" />
        </svg>
      </span>
      {children}
    </p>
  )
}

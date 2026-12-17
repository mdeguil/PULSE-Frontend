import type { ReactNode } from 'react'

export default function HighlightedText({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg className="absolute -bottom-2 -left-1 h-2.5 w-[calc(100%+8px)]" viewBox="0 0 160 8" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 6C40 2 70 3 95 3.5S140 2 158 5" fill="none" stroke="#e0a9a6" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </span>
  )
}

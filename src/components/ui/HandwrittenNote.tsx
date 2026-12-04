import type { ReactNode } from 'react'

export default function HandwrittenNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`font-hand text-brand ${className}`}>{children}</span>
}

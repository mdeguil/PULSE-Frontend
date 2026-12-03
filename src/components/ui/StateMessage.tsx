import type { ReactNode } from 'react'

export default function StateMessage({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-4 bg-white p-6 text-[15px] text-ink-muted shadow-card" role="status">
      {children}
      {action}
    </div>
  )
}

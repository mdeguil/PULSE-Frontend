import type { ReactNode } from 'react'

interface InfoTileProps {
  icon: ReactNode
  label: string
  children: ReactNode
  iconClassName?: string
}

export default function InfoTile({ icon, label, children, iconClassName = 'text-ink' }: InfoTileProps) {
  return (
    <div className="flex h-[62px] items-center gap-[11px] bg-page px-[13px]">
      <span className={`flex size-[35px] shrink-0 items-center justify-center bg-surface ${iconClassName}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-ink-muted">{label}</p>
        <p className="text-[15px] leading-tight font-bold text-ink">{children}</p>
      </div>
    </div>
  )
}

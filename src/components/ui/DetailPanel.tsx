import type { ReactNode } from 'react'
import PeopleIllustration from './PeopleIllustration'
import StatusBadge, { type Status } from './StatusBadge'

interface DetailPanelProps {
  status: Status
  title: string
  children: ReactNode
}

export default function DetailPanel({ status, title, children }: DetailPanelProps) {
  return (
    <article className="bg-white shadow-card" aria-labelledby="detail-title">
      <div className="relative h-[142px] overflow-hidden bg-surface">
        <div className="absolute top-[17px] left-5">
          <StatusBadge status={status} onSurface />
        </div>
        <PeopleIllustration className="absolute right-0 bottom-0 h-[142px] w-[327px]" />
      </div>

      <div className="px-[29px] pt-[26px] pb-[30px]">
        <h2 id="detail-title" className="text-[26px] leading-tight font-bold tracking-tight text-ink">
          {title}
        </h2>
        {children}
      </div>
    </article>
  )
}

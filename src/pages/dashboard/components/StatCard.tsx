import type { ReactNode } from 'react'
import ArrowLink from '../../../components/ui/ArrowLink'
import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import IconBox from '../../../components/ui/IconBox'

interface StatCardProps {
  icon: ReactNode
  label: string
  value: string
  linkLabel: string
  href: string
  variant?: 'white' | 'beige'
  note?: string
}

export default function StatCard({ icon, label, value, linkLabel, href, variant = 'white', note }: StatCardProps) {
  const isBeige = variant === 'beige'

  return (
    <article className={`relative flex flex-col px-[21px] pt-[21px] pb-[27px] ${isBeige ? 'bg-surface' : 'bg-white shadow-card'}`}>
      {note && <HandwrittenNote className="stat-card__note text-[19px]">{note}</HandwrittenNote>}
      <IconBox className={isBeige ? 'bg-white' : 'bg-surface'}>{icon}</IconBox>
      <h2 className={`mt-6 text-[13px] font-semibold ${isBeige ? 'text-brand' : 'text-ink-muted'}`}>{label}</h2>
      <p className="mt-1.5 text-[26px] leading-[1.06] font-bold tracking-tight text-ink">{value}</p>
      <ArrowLink href={href} className="mt-auto pt-5 text-brand">
        {linkLabel}
      </ArrowLink>
    </article>
  )
}

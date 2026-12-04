import type { ReactNode } from 'react'
import IconBox from '../../../components/ui/IconBox'

interface MetricTileProps {
  label: string
  value: number
  unit?: string
  children: ReactNode
}

export default function MetricTile({ label, value, unit, children }: MetricTileProps) {
  return (
    <article className="bg-white px-5 pt-5 pb-6 shadow-card">
      <IconBox>{children}</IconBox>
      <h3 className="mt-[18px] text-[13px] font-semibold text-ink-muted">{label}</h3>
      <p className="mt-1 flex items-baseline gap-2 text-ink">
        <span className="text-[34px] leading-none font-bold tracking-tight">{value}</span>
        {unit && <span className="text-[17px] font-semibold text-ink-soft">{unit}</span>}
      </p>
    </article>
  )
}

import { formatNumber } from '../../../utils/format'

interface MetricTileProps {
  label: string
  value: number | null
  unit?: string | null
}

export default function MetricTile({ label, value, unit }: MetricTileProps) {
  return (
    <article className="bg-white px-5 pt-5 pb-6 shadow-card">
      <h3 className="text-[13px] font-semibold text-ink-muted">{label}</h3>
      {value === null ? (
        <p className="mt-2 text-[14px] text-ink-soft">Pas encore de données pour cet indicateur.</p>
      ) : (
        <p className="mt-2 flex items-baseline gap-2 text-ink">
          <span className="text-[34px] leading-none font-bold tracking-tight">{formatNumber(value)}</span>
          {unit && <span className="text-[17px] font-semibold text-ink-soft">{unit}</span>}
        </p>
      )}
    </article>
  )
}

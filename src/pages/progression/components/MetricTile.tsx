import { METRIC_LABELS } from '../../../constants/labels'
import type { ProgressMetric } from '../../../types/progress.types'
import { formatNumber } from '../../../utils/helpers'

export default function MetricTile({ metric }: { metric: ProgressMetric }) {
  const hasValue = metric.available && metric.value !== null

  return (
    <article className="bg-white px-5 pt-5 pb-6 shadow-card">
      <h3 className="text-[13px] font-semibold text-ink-muted">{metric.label ?? METRIC_LABELS[metric.metricType]}</h3>
      {hasValue ? (
        <p className="mt-2 flex items-baseline gap-2 text-ink">
          <span className="text-[34px] leading-none font-bold tracking-tight">{formatNumber(metric.value ?? 0)}</span>
          {metric.unit && <span className="text-[17px] font-semibold text-ink-soft">{metric.unit}</span>}
        </p>
      ) : (
        <p className="mt-2 text-[14px] text-ink-soft">Pas encore de données pour cet indicateur.</p>
      )}
    </article>
  )
}

import type { MetricType, Progress, ProgressMetric } from '../types/progress.types'

export function getMetric(progress: Progress, metricType: MetricType): ProgressMetric | null {
  const metric = progress.metrics.find((m) => m.metricType === metricType)
  return metric?.available ? metric : null
}

export function getMetricValue(progress: Progress, metricType: MetricType): number | null {
  return getMetric(progress, metricType)?.value ?? null
}

export function countActive(items: { status: string }[]): number {
  return items.filter((item) => item.status === 'ACTIVE').length
}

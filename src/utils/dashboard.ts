import type { Participation } from '../types/challenge.types'
import type { MetricType, Progress } from '../types/progress.types'

export function getMetricValue(progress: Progress, metricType: MetricType): number {
  return progress.metrics.find((metric) => metric.metricType === metricType)?.value ?? 0
}

export function countActiveObjectives(participations: Participation[]): number {
  return participations.filter((p) => p.status === 'ACTIVE' && p.challenge.status !== 'CLOSED').length
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count > 1 ? plural : singular}`
}

export function getFirstName(displayName: string): string {
  return displayName.split(' ')[0]
}

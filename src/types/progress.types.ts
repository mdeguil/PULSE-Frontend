import type { Participation } from './challenge.types'
import type { Goal } from './goal.types'

export type MetricType =
  | 'WEEKLY_ACTIVE_DAYS'
  | 'STREAK_DAYS'
  | 'WELLBEING_CHECKINS'
  | 'CHALLENGES_ACTIVE'
  | 'GOALS_CLOSED'
  | 'HYDRATION_DAYS'

export interface ProgressMetric {
  metricType: MetricType
  available: boolean
  metricId: string | null
  label: string | null
  value: number | null
  unit: string | null
  periodStart: string | null
  periodEnd: string | null
}

export interface Progress {
  metrics: ProgressMetric[]
  goals: Goal[]
  participations: Participation[]
}

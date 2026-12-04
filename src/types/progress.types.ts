export type MetricType =
  | 'WEEKLY_ACTIVE_DAYS'
  | 'STREAK_DAYS'
  | 'WELLBEING_CHECKINS'
  | 'CHALLENGES_ACTIVE'
  | 'GOALS_CLOSED'
  | 'HYDRATION_DAYS'

export type DayStatus = 'DONE' | 'MISSED' | 'TODAY' | 'UPCOMING'

export interface Metric {
  metricId: string
  periodStart: string
  periodEnd: string
  metricType: MetricType
  label: string
  value: number
  unit: string
}

export interface Progress {
  metrics: Metric[]
  weekActivity: DayStatus[]
}

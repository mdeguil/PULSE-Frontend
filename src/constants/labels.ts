import type { Category } from '../types/challenge.types'
import type { PreferredTime } from '../types/preference.types'
import type { MetricType } from '../types/progress.types'

export const CATEGORY_LABELS: Record<Category, string> = {
  ACTIVITE: 'Activité',
  SOMMEIL: 'Sommeil',
  HYDRATATION: 'Hydratation',
  STRESS: 'Stress',
  NUTRITION: 'Nutrition',
}

export const PREFERRED_TIME_LABELS: Record<PreferredTime, string> = {
  MATIN: 'le matin',
  MIDI: 'le midi',
  SOIR: 'le soir',
}

export const METRIC_LABELS: Record<MetricType, string> = {
  WEEKLY_ACTIVE_DAYS: 'Jours actifs dans la semaine',
  STREAK_DAYS: 'Série de suivi en cours',
  WELLBEING_CHECKINS: 'Check-ins bien-être',
  CHALLENGES_ACTIVE: 'Défis collectifs actifs',
  GOALS_CLOSED: 'Objectifs clôturés',
  HYDRATION_DAYS: 'Jours objectif hydratation atteint',
}

import type { Category } from '../types/challenge.types'
import type { PreferredTime } from '../types/preference.types'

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

export const WEEK_DAY_LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

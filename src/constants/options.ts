import type { Category, ChallengeStatus } from '../types/challenge.types'
import type { ContentStatus, ContentType } from '../types/content.types'
import type { PreferredTime, ReminderFrequency } from '../types/preference.types'

export const CATEGORIES: Category[] = ['ACTIVITE', 'SOMMEIL', 'HYDRATATION', 'STRESS', 'NUTRITION']

export const UNITS = ['min/jour', 'pas/jour', 'h/nuit', 'L/jour', 'repas/jour']

export const CHALLENGE_STATUSES: ChallengeStatus[] = ['OPEN', 'UPCOMING', 'CLOSED']

export const CONTENT_TYPES: ContentType[] = ['ARTICLE', 'FICHE', 'CONSEIL']

export const CONTENT_STATUSES: ContentStatus[] = ['DRAFT', 'PUBLISHED']

export const REMINDER_FREQUENCIES: ReminderFrequency[] = ['QUOTIDIEN', 'HEBDOMADAIRE', 'AUCUN']

export const PREFERRED_TIMES: PreferredTime[] = ['MATIN', 'MIDI', 'SOIR']

export const DAYS_PER_WEEK = 7

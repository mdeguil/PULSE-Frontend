import type { Category } from './challenge.types'

export type ReminderFrequency = 'QUOTIDIEN' | 'HEBDOMADAIRE' | 'AUCUN'

export type PreferredTime = 'MATIN' | 'MIDI' | 'SOIR'

export interface Preference {
  preferenceId: string
  priorityTheme: Category
  notifications: boolean
  reminderFrequency: ReminderFrequency
  preferredTime: PreferredTime
  challengeParticipation: boolean
}

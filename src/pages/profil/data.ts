// Static data displayed by the page for now.
import type { Preference } from '../../types/preference.types'

export const DISPLAY_NAME = 'Alex Martin'

export const PREFERENCE: Preference = {
  preferenceId: 'pref-001',
  priorityTheme: 'ACTIVITE',
  notifications: true,
  reminderFrequency: 'QUOTIDIEN',
  preferredTime: 'MATIN',
  challengeParticipation: true,
}

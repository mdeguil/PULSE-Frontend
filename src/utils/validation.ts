import type { ChallengeInput } from '../types/admin.types'
import type { ContentInput } from '../types/content.types'

export function validateChallenge(input: ChallengeInput): string | null {
  if (!input.title.trim() || !input.description.trim() || !input.unit.trim()) {
    return 'Renseignez le titre, la description et l’unité.'
  }
  if (!input.startDate || !input.endDate) {
    return 'Renseignez la période du défi.'
  }
  if (input.startDate > input.endDate) {
    return 'La date de fin doit être après la date de début.'
  }
  if (!(input.targetValue > 0)) {
    return 'La valeur cible doit être supérieure à 0.'
  }
  return null
}

export function validateContent(input: ContentInput): string | null {
  return input.title.trim() ? null : 'Renseignez le titre du contenu.'
}

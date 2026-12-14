import type { ChallengeInput } from '../types/admin.types'
import type { ContentInput } from '../types/content.types'

export function validateChallenge(input: ChallengeInput): string | null {
  const missing = [
    !input.title.trim() && 'titre',
    !input.description.trim() && 'description',
    !input.startDate && 'date de début',
    !input.endDate && 'date de fin',
    !input.unit.trim() && 'unité',
  ].filter(Boolean)
  if (missing.length > 0) {
    return `Champ obligatoire manquant : ${missing.join(', ')}.`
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

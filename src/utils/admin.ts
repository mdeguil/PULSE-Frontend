import type { ChallengeInput } from '../types/admin.types'
import type { ContentInput } from '../types/content.types'

const shortDate = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit' })
const fullDate = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })

function parseDate(isoDate: string): Date {
  const [year, month, day] = isoDate.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatShortDate(isoDate: string): string {
  return shortDate.format(parseDate(isoDate))
}

export function formatFullDate(isoDate: string): string {
  return fullDate.format(new Date(isoDate))
}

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

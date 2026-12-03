import type { Challenge, Participation } from '../types/challenge.types'
import { formatNumber } from './helpers'

const dayFormatter = new Intl.DateTimeFormat('fr-FR', { day: 'numeric' })
const fullFormatter = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

function parseDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatPeriod(startDate: string, endDate: string): { start: string; end: string } {
  const start = parseDate(startDate)
  const end = parseDate(endDate)
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()

  return {
    start: sameMonth ? dayFormatter.format(start) : fullFormatter.format(start),
    end: fullFormatter.format(end),
  }
}

export function formatTarget(challenge: Challenge): string {
  return `${formatNumber(challenge.targetValue)} ${challenge.unit.replace('/', ' / ')}`
}

export function findActiveParticipation(participations: Participation[], challengeId: string) {
  return participations.find((p) => p.challenge.challengeId === challengeId && p.status === 'ACTIVE')
}

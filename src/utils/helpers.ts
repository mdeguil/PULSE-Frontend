import type { ChallengeStatus, Participation, ParticipationStatus } from '../types/challenge.types'

const HIDDEN_VALUE_UNITS = ['pas']

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(value)
}

export function getBaseUnit(unit: string): string {
  return unit.split('/')[0].trim()
}

export function getProgressRatio({ progressValue, challenge }: Participation): number {
  return Math.min(progressValue / challenge.targetValue, 1)
}

export function isGoalReached(participation: Participation): boolean {
  return participation.progressValue >= participation.challenge.targetValue
}

export function formatProgressValue({ progressValue, challenge }: Participation): string {
  const unit = getBaseUnit(challenge.unit)
  const suffix = HIDDEN_VALUE_UNITS.includes(unit) ? '' : ` ${unit}`
  return `${formatNumber(progressValue)} / ${formatNumber(challenge.targetValue)}${suffix}`
}

function formatRemaining(remaining: number, unit: string): string {
  if (unit === 'h') return `${Math.round(remaining * 60)} minutes`
  if (unit === 'min') return `${formatNumber(remaining)} minutes`
  return `${formatNumber(remaining)} ${unit}`
}

export function getProgressHint(participation: Participation): string {
  const { challenge, progressValue } = participation
  const remaining = formatRemaining(challenge.targetValue - progressValue, getBaseUnit(challenge.unit))

  if (challenge.category === 'SOMMEIL') return `Plus que ${remaining} de sommeil`
  if (getProgressRatio(participation) >= 0.75) return `Encore ${remaining}, vous y êtes presque`
  return `Encore ${remaining}, continuez comme ça`
}

export function getDisplayStatus(participation: Participation): ChallengeStatus | ParticipationStatus {
  return participation.challenge.status === 'CLOSED' ? 'CLOSED' : participation.status
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// Static data displayed by the page for now.
import type { Participation } from '../../types/challenge.types'
import type { DayStatus } from '../../types/progress.types'

export const FIRST_NAME = 'Alex'

export const WEEK_LABEL = 'Semaine du 9 au 15 février'

export const WEEK_ACTIVITY: DayStatus[] = ['DONE', 'MISSED', 'DONE', 'DONE', 'DONE', 'DONE', 'TODAY']

export const STREAK_DAYS = 4

export const ACTIVE_OBJECTIVES = 2

export const ACTIVE_CHALLENGES = 1

export const CURRENT_OBJECTIVE: Participation = {
  participationId: 'part-001',
  joinedAt: '2026-02-02T08:30:00Z',
  progressValue: 6250,
  status: 'ACTIVE',
  challenge: {
    challengeId: 'chl-001',
    title: '8 000 pas par jour',
    category: 'ACTIVITE',
    description: 'Marcher au moins 8 000 pas chaque jour.',
    startDate: '2026-02-01',
    endDate: '2026-03-31',
    targetValue: 8000,
    unit: 'pas/jour',
    status: 'OPEN',
  },
}

export const CURRENT_CHALLENGE: Participation = {
  participationId: 'part-004',
  joinedAt: '2026-02-03T07:45:00Z',
  progressValue: 7800,
  status: 'ACTIVE',
  challenge: {
    challengeId: 'chl-004',
    title: '10 000 pas ensemble',
    category: 'ACTIVITE',
    description: 'Atteindre 10 000 pas par jour pendant la période du défi.',
    startDate: '2026-02-01',
    endDate: '2026-02-28',
    targetValue: 10000,
    unit: 'pas/jour',
    status: 'OPEN',
  },
}

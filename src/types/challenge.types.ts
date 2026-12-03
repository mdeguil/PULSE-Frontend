export type Category = 'ACTIVITE' | 'SOMMEIL' | 'HYDRATATION' | 'STRESS' | 'NUTRITION'

export type ChallengeStatus = 'OPEN' | 'UPCOMING' | 'CLOSED'

export type ParticipationStatus = 'ACTIVE' | 'LEFT' | 'COMPLETED'

export interface Challenge {
  challengeId: string
  title: string
  category: Category
  description: string
  startDate: string
  endDate: string
  targetValue: number
  unit: string
  status: ChallengeStatus
}

export interface Participation {
  participationId: string
  challenge: Challenge
  joinedAt: string
  progressValue: number
  status: ParticipationStatus
}

export interface ObjectiveDraft {
  title: string
  category: Category
  targetValue: number
  unit: string
}

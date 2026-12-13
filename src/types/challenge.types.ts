export type Category = 'ACTIVITE' | 'SOMMEIL' | 'HYDRATATION' | 'STRESS' | 'NUTRITION'

export type ChallengeStatus = 'OPEN' | 'UPCOMING' | 'CLOSED'

export type ParticipationStatus = 'ACTIVE' | 'LEFT' | 'COMPLETED'

export interface ChallengeBase {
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

export interface Challenge extends ChallengeBase {
  joined: boolean
  joinable: boolean
  myProgressValue: number | null
}

export interface Participation {
  participationId: string
  challengeId: string
  challengeTitle: string
  joinedAt: string
  progressValue: number
  status: ParticipationStatus
}

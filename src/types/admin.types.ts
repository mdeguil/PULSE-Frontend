import type { ChallengeBase } from './challenge.types'

export interface AdminChallenge extends ChallengeBase {
  createdBy: string
}

export type ChallengeInput = Omit<ChallengeBase, 'challengeId'>

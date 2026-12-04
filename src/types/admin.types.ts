import type { Challenge } from './challenge.types'

export type ChallengeInput = Omit<Challenge, 'challengeId'>

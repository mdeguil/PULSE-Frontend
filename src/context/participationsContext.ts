import { createContext } from 'react'
import type { Challenge, ObjectiveDraft, Participation } from '../types/challenge.types'

export interface ParticipationsState {
  participations: Participation[]
  isLoading: boolean
  error: string | null
  reload: () => void
  join: (challenge: Challenge) => Participation
  leave: (challengeId: string) => Participation
  saveObjective: (draft: ObjectiveDraft, participationId?: string) => Participation
}

export const ParticipationsContext = createContext<ParticipationsState | null>(null)

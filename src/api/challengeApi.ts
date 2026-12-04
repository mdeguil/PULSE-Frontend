import type { Challenge, Participation } from '../types/challenge.types'
import { apiClient } from './apiClient'

export const challengeApi = {
  getAll: () => apiClient.get<Challenge[]>('/challenges'),
  join: (challengeId: string) => apiClient.post<Participation>(`/challenges/${challengeId}/join`),
  leave: (challengeId: string) => apiClient.post<Participation>(`/challenges/${challengeId}/leave`),
}

import type { Challenge, Participation } from '../types/challenge.types'
import { apiClient } from './apiClient'

export const challengeApi = {
  getAll: () => apiClient.get<Challenge[]>('/challenges'),
  get: (challengeId: string) => apiClient.get<Challenge>(`/challenges/${encodeURIComponent(challengeId)}`),
  join: (challengeId: string) => apiClient.post<Participation>(`/challenges/${encodeURIComponent(challengeId)}/join`),
  leave: (challengeId: string) => apiClient.post<Participation>(`/challenges/${encodeURIComponent(challengeId)}/leave`),
}

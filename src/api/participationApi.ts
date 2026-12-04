import type { ObjectiveDraft, Participation } from '../types/challenge.types'
import { apiClient } from './apiClient'

export const participationApi = {
  getMine: () => apiClient.get<Participation[]>('/me/participations'),
  create: (draft: ObjectiveDraft) => apiClient.post<Participation>('/me/participations', draft),
  update: (participationId: string, draft: ObjectiveDraft) =>
    apiClient.put<Participation>(`/me/participations/${participationId}`, draft),
}

import type { ChallengeInput } from '../types/admin.types'
import type { Challenge } from '../types/challenge.types'
import type { Content, ContentInput } from '../types/content.types'
import { apiClient } from './apiClient'

export const adminApi = {
  getChallenges: () => apiClient.get<Challenge[]>('/admin/challenges'),
  createChallenge: (input: ChallengeInput) => apiClient.post<Challenge>('/admin/challenges', input),
  updateChallenge: (challengeId: string, input: ChallengeInput) =>
    apiClient.put<Challenge>(`/admin/challenges/${challengeId}`, input),
  getContents: () => apiClient.get<Content[]>('/admin/contents'),
  createContent: (input: ContentInput) => apiClient.post<Content>('/admin/contents', input),
  updateContent: (contentId: string, input: ContentInput) =>
    apiClient.put<Content>(`/admin/contents/${contentId}`, input),
}

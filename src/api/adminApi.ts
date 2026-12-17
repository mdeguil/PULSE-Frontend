import type { AdminChallenge, ChallengeInput } from '../types/admin.types'
import type { Content, ContentInput } from '../types/content.types'
import { apiClient } from './apiClient'

function toChallengeRequest({ title, category, description, startDate, endDate, targetValue, unit, status }: ChallengeInput) {
  return { title, category, description, startDate, endDate, targetValue, unit, status }
}

function toContentRequest({ title, type, category, status }: ContentInput) {
  return { title, type, category, status }
}

export const adminApi = {
  getChallenges: () => apiClient.get<AdminChallenge[]>('/admin/challenges'),
  createChallenge: (input: ChallengeInput) => apiClient.post<AdminChallenge>('/admin/challenges', toChallengeRequest(input)),
  updateChallenge: (challengeId: string, input: ChallengeInput) =>
    apiClient.put<AdminChallenge>(`/admin/challenges/${encodeURIComponent(challengeId)}`, toChallengeRequest(input)),
  getContents: () => apiClient.get<Content[]>('/admin/contents'),
  createContent: (input: ContentInput) => apiClient.post<Content>('/admin/contents', toContentRequest(input)),
  updateContent: (contentId: string, input: ContentInput) =>
    apiClient.put<Content>(`/admin/contents/${encodeURIComponent(contentId)}`, toContentRequest(input)),
}

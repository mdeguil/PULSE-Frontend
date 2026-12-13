import type { Goal, GoalRequest } from '../types/goal.types'
import { apiClient } from './apiClient'

const goalPath = (goalId: string) => `/me/goals/${encodeURIComponent(goalId)}`

export const goalApi = {
  getMine: () => apiClient.get<Goal[]>('/me/goals'),
  create: (request: GoalRequest) => apiClient.post<Goal>('/me/goals', request),
  update: (goalId: string, request: GoalRequest) => apiClient.put<Goal>(goalPath(goalId), request),
  updateProgress: (goalId: string, currentValue: number) => apiClient.put<Goal>(`${goalPath(goalId)}/progress`, { currentValue }),
  suspend: (goalId: string) => apiClient.post<Goal>(`${goalPath(goalId)}/suspend`),
  close: (goalId: string) => apiClient.post<Goal>(`${goalPath(goalId)}/close`),
}

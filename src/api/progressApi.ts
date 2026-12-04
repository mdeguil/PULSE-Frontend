import type { Progress } from '../types/progress.types'
import { apiClient } from './apiClient'

export const progressApi = {
  getMine: () => apiClient.get<Progress>('/me/progress'),
}

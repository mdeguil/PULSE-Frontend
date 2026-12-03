import type { CurrentUser } from '../types/user.types'
import { apiClient } from './apiClient'

export const meApi = {
  get: () => apiClient.get<CurrentUser>('/me'),
}

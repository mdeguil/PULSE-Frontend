import type { LoginCredentials, Session } from '../types/user.types'
import { apiClient } from './apiClient'

export const authApi = {
  login: (credentials: LoginCredentials) => apiClient.post<Session>('/auth/login', credentials),
}

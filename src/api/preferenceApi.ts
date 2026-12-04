import type { Preference } from '../types/preference.types'
import { apiClient } from './apiClient'

export const preferenceApi = {
  getMine: () => apiClient.get<Preference>('/me/preferences'),
}

import type { Preference } from '../types/preference.types'
import { apiClient } from './apiClient'
import { ApiError } from './apiError'

export const preferenceApi = {
  getMine: () =>
    apiClient.get<Preference>('/me/preferences').catch((error) => {
      if (error instanceof ApiError && error.status === 404) {
        return null
      }
      throw error
    }),
  update: (preference: Preference) => apiClient.put<Preference>('/me/preferences', preference),
}

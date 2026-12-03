import { API_BASE_URL, USE_MOCKS } from '../constants/config'
import { ApiError } from './apiError'
import { mockRequest } from './mock/mockServer'

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

let accessToken: string | null = null

export function setAccessToken(token: string | null) {
  accessToken = token
}

export async function apiRequest<T>(method: HttpMethod, path: string, body?: unknown): Promise<T> {
  if (USE_MOCKS) {
    return mockRequest<T>(method, path, body)
  }

  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'NETWORK_ERROR')
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new ApiError(response.status, error.code ?? 'INTERNAL_ERROR')
  }

  if (response.status === 204) {
    return undefined as T
  }
  return response.json()
}

export const apiClient = {
  get: <T>(path: string) => apiRequest<T>('GET', path),
  post: <T>(path: string, body?: unknown) => apiRequest<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => apiRequest<T>('PUT', path, body),
}

import { API_BASE_URL } from '../constants/config'
import { ApiError } from './apiError'
import { tokenStorage } from './tokenStorage'

type HttpMethod = 'GET' | 'POST' | 'PUT'

let unauthorizedHandler: (() => void) | null = null

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler
}

async function request<T>(method: HttpMethod, path: string, body?: unknown): Promise<T> {
  const token = tokenStorage.get()
  const headers: Record<string, string> = {}
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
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
    if (response.status === 401 && token) {
      tokenStorage.clear()
      unauthorizedHandler?.()
    }
    throw new ApiError(response.status, error.code ?? 'INTERNAL_ERROR')
  }

  if (response.status === 204) {
    return undefined as T
  }
  return response.json()
}

export const apiClient = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
}

export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

export const USE_MOCKS: boolean = import.meta.env.VITE_USE_MOCKS !== 'false'

export const MOCK_ROLE: string = import.meta.env.VITE_MOCK_ROLE ?? 'USER'

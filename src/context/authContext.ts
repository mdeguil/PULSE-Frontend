import { createContext } from 'react'
import type { CurrentUser, LoginCredentials } from '../types/user.types'

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous'

export interface AuthState {
  status: AuthStatus
  user: CurrentUser | null
  login: (credentials: LoginCredentials) => Promise<CurrentUser>
  logout: () => void
}

export const AuthContext = createContext<AuthState | null>(null)

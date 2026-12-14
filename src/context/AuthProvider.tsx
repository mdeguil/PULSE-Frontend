import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { setUnauthorizedHandler } from '../api/apiClient'
import { ApiError } from '../api/apiError'
import { authApi } from '../api/authApi'
import { meApi } from '../api/meApi'
import { tokenStorage } from '../api/tokenStorage'
import type { CurrentUser, LoginCredentials, Role, Session } from '../types/user.types'
import { AuthContext, type AuthStatus } from './authContext'

const ROLES: Role[] = ['USER', 'FUNCTIONAL_ADMIN']

function isValidSession(session: Partial<Session> | null): session is Session {
  return (
    typeof session?.accessToken === 'string' &&
    session.accessToken.length > 0 &&
    typeof session.userId === 'string' &&
    typeof session.displayName === 'string' &&
    ROLES.includes(session.role as Role)
  )
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [status, setStatus] = useState<AuthStatus>(() => (tokenStorage.get() ? 'loading' : 'anonymous'))

  const logout = useCallback(() => {
    tokenStorage.clear()
    setUser(null)
    setStatus('anonymous')
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  useEffect(() => {
    if (!tokenStorage.get()) {
      return
    }
    meApi
      .get()
      .then((current) => {
        setUser(current)
        setStatus('authenticated')
      })
      .catch(logout)
  }, [logout])

  const login = async (credentials: LoginCredentials) => {
    tokenStorage.clear()
    const session = await authApi.login(credentials)
    if (!isValidSession(session)) {
      throw new ApiError(502, 'AUTH_INVALID_RESPONSE')
    }
    tokenStorage.set(session.accessToken)
    const current: CurrentUser = { userId: session.userId, displayName: session.displayName, role: session.role }
    setUser(current)
    setStatus('authenticated')
    return current
  }

  return <AuthContext.Provider value={{ status, user, login, logout }}>{children}</AuthContext.Provider>
}

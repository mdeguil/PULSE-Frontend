import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { setUnauthorizedHandler } from '../api/apiClient'
import { authApi } from '../api/authApi'
import { meApi } from '../api/meApi'
import { tokenStorage } from '../api/tokenStorage'
import type { CurrentUser, LoginCredentials } from '../types/user.types'
import { AuthContext, type AuthStatus } from './authContext'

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
    tokenStorage.set(session.accessToken)
    const current: CurrentUser = { userId: session.userId, displayName: session.displayName, role: session.role }
    setUser(current)
    setStatus('authenticated')
    return current
  }

  return <AuthContext.Provider value={{ status, user, login, logout }}>{children}</AuthContext.Provider>
}

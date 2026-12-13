import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import StateMessage from '../components/ui/StateMessage'
import { useAuth } from '../hooks/useAuth'
import type { Role } from '../types/user.types'
import { getHomePath } from '../utils/auth'

interface ProtectedRouteProps {
  role: Role
  children: ReactNode
}

export default function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const { status, user } = useAuth()

  if (status === 'loading') {
    return (
      <div className="flex min-h-svh items-center justify-center bg-page px-5 font-sans">
        <div className="w-full max-w-md">
          <StateMessage>Chargement de votre session…</StateMessage>
        </div>
      </div>
    )
  }
  if (!user) {
    return <Navigate to="/login" replace />
  }
  if (user.role !== role) {
    return <Navigate to={getHomePath(user.role)} replace />
  }
  return children
}

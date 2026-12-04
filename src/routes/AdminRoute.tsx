import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { meApi } from '../api/meApi'
import StateMessage from '../components/ui/StateMessage'
import type { CurrentUser } from '../types/user.types'
import { getErrorMessage } from '../utils/errorMessages'

type AccessState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; user: CurrentUser }

interface AdminRouteProps {
  children: (user: CurrentUser) => ReactNode
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const [access, setAccess] = useState<AccessState>({ status: 'loading' })

  useEffect(() => {
    meApi
      .get()
      .then((user) => setAccess({ status: 'ready', user }))
      .catch((error) => setAccess({ status: 'error', message: getErrorMessage(error) }))
  }, [])

  if (access.status === 'ready' && access.user.role === 'FUNCTIONAL_ADMIN') {
    return children(access.user)
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-page px-5 font-sans">
      <div className="w-full max-w-md">
        {access.status === 'loading' && <StateMessage>Vérification de vos droits…</StateMessage>}
        {access.status === 'error' && <StateMessage>{access.message}</StateMessage>}
        {access.status === 'ready' && (
          <StateMessage
            action={
              <Link to="/" className="text-[15px] font-bold text-brand">
                Retour à mon espace
              </Link>
            }
          >
            <strong className="text-[18px] text-ink">Accès refusé</strong>
            L’administration est réservée aux administrateurs fonctionnels.
          </StateMessage>
        )}
      </div>
    </div>
  )
}

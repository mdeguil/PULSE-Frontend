import { useEffect, useState } from 'react'
import { meApi } from '../api/meApi'
import type { CurrentUser } from '../types/user.types'

export function useCurrentUser() {
  const [user, setUser] = useState<CurrentUser | null>(null)

  useEffect(() => {
    meApi.get().then(setUser).catch(() => setUser(null))
  }, [])

  return user
}

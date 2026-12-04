import { useCallback, useEffect, useState } from 'react'
import { participationApi } from '../api/participationApi'
import type { ObjectiveDraft, Participation } from '../types/challenge.types'
import { getErrorMessage } from '../utils/errorMessages'

export function useMyObjectives() {
  const [objectives, setObjectives] = useState<Participation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchObjectives = useCallback(() => {
    participationApi
      .getMine()
      .then((list) => {
        setObjectives(list)
        setError(null)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(fetchObjectives, [fetchObjectives])

  const reload = () => {
    setIsLoading(true)
    fetchObjectives()
  }

  const save = async (draft: ObjectiveDraft, participationId?: string) => {
    if (participationId) {
      const updated = await participationApi.update(participationId, draft)
      setObjectives((list) => list.map((p) => (p.participationId === participationId ? updated : p)))
      return updated
    }
    const created = await participationApi.create(draft)
    setObjectives((list) => [...list, created])
    return created
  }

  return { objectives, isLoading, error, reload, save }
}

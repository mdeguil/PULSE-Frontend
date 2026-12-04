import { useCallback, useEffect, useState } from 'react'
import { preferenceApi } from '../api/preferenceApi'
import { progressApi } from '../api/progressApi'
import type { Preference } from '../types/preference.types'
import type { Progress } from '../types/progress.types'
import { getErrorMessage } from '../utils/errorMessages'
import { useParticipations } from './useParticipations'

export function useDashboard() {
  const { participations, isLoading: participationsLoading, error: participationsError } = useParticipations()
  const [summary, setSummary] = useState<{ progress: Progress; preference: Preference } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboard = useCallback(() => {
    Promise.all([progressApi.getMine(), preferenceApi.getMine()])
      .then(([progress, preference]) => {
        setSummary({ progress, preference })
        setError(null)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(fetchDashboard, [fetchDashboard])

  const reload = () => {
    setIsLoading(true)
    fetchDashboard()
  }

  const isReady = summary !== null && !participationsLoading && !participationsError

  return {
    data: isReady ? { ...summary, participations } : null,
    isLoading: isLoading || participationsLoading,
    error: error ?? participationsError,
    reload,
  }
}

import { useCallback, useEffect, useState } from 'react'
import { participationApi } from '../api/participationApi'
import { preferenceApi } from '../api/preferenceApi'
import { progressApi } from '../api/progressApi'
import type { Participation } from '../types/challenge.types'
import type { Preference } from '../types/preference.types'
import type { Progress } from '../types/progress.types'
import { getErrorMessage } from '../utils/errorMessages'

interface DashboardData {
  progress: Progress
  participations: Participation[]
  preference: Preference
}

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboard = useCallback(() => {
    Promise.all([progressApi.getMine(), participationApi.getMine(), preferenceApi.getMine()])
      .then(([progress, participations, preference]) => {
        setData({ progress, participations, preference })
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

  return { data, isLoading, error, reload }
}

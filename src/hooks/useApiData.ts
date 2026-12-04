import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '../utils/errorMessages'

export function useApiData<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(() => {
    fetcher()
      .then((result) => {
        setData(result)
        setError(null)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [fetcher])

  useEffect(fetchData, [fetchData])

  const reload = () => {
    setIsLoading(true)
    fetchData()
  }

  return { data, isLoading, error, reload }
}

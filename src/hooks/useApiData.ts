import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '../utils/errorMessages'

export function useApiData<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(() => {
    fetcher()
      .then((result) => {
        setData(result)
        setError(null)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [fetcher])

  useEffect(load, [load])

  const reload = () => {
    setIsLoading(true)
    load()
  }

  return { data, setData, isLoading, error, reload }
}

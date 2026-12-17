import { preferenceApi } from '../api/preferenceApi'
import type { Preference } from '../types/preference.types'
import { useApiData } from './useApiData'

export function usePreference() {
  const { data, setData, isLoading, error, reload } = useApiData(preferenceApi.getMine)

  const save = async (preference: Preference) => {
    setData(await preferenceApi.update(preference))
  }

  return { preference: data, isLoading, error, reload, save }
}

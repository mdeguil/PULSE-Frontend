import { challengeApi } from '../api/challengeApi'
import { progressApi } from '../api/progressApi'
import { useApiData } from './useApiData'

const fetchProgression = () =>
  Promise.all([progressApi.getMine(), challengeApi.getAll()]).then(([progress, challenges]) => ({ progress, challenges }))

export function useProgression() {
  return useApiData(fetchProgression)
}

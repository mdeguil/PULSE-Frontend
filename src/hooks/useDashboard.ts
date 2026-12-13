import { preferenceApi } from '../api/preferenceApi'
import { progressApi } from '../api/progressApi'
import { useApiData } from './useApiData'

const fetchDashboard = () =>
  Promise.all([progressApi.getMine(), preferenceApi.getMine()]).then(([progress, preference]) => ({ progress, preference }))

export function useDashboard() {
  return useApiData(fetchDashboard)
}

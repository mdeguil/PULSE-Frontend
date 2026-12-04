import { useOutletContext } from 'react-router'
import type { AdminStore } from '../../hooks/useAdminStore'

export function useAdminData() {
  return useOutletContext<AdminStore>()
}

import { Outlet } from 'react-router'
import AdminLayout from '../../components/layout/AdminLayout'
import { useAdminStore } from '../../hooks/useAdminStore'
import { useAuth } from '../../hooks/useAuth'

export default function AdminPage() {
  const { user } = useAuth()
  const store = useAdminStore()

  if (!user) {
    return null
  }

  return (
    <AdminLayout user={user}>
      <Outlet context={store} />
    </AdminLayout>
  )
}

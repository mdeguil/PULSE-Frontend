import { Outlet } from 'react-router'
import AdminLayout from '../../components/layout/AdminLayout'
import { useAdminStore } from '../../hooks/useAdminStore'
import AdminRoute from '../../routes/AdminRoute'
import type { CurrentUser } from '../../types/user.types'

function AdminArea({ user }: { user: CurrentUser }) {
  const store = useAdminStore(user.userId)

  return (
    <AdminLayout user={user}>
      <Outlet context={store} />
    </AdminLayout>
  )
}

export default function AdminPage() {
  return <AdminRoute>{(user) => <AdminArea user={user} />}</AdminRoute>
}

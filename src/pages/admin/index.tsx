import { Outlet } from 'react-router'
import AdminLayout from '../../components/layout/AdminLayout'
import AdminRoute from '../../routes/AdminRoute'

export default function AdminPage() {
  return <AdminRoute>{(user) => <AdminLayout user={user}><Outlet /></AdminLayout>}</AdminRoute>
}

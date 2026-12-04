import MainLayout from './components/layout/MainLayout'
import DashboardPage from './pages/dashboard'

export default function App() {
  return (
    <MainLayout activeHref="/">
      <DashboardPage />
    </MainLayout>
  )
}

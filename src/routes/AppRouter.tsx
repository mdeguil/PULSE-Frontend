import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import AdminPage from '../pages/admin'
import ChallengeEditor from '../pages/admin/components/ChallengeEditor'
import ChallengesList from '../pages/admin/components/ChallengesList'
import ContentEditor from '../pages/admin/components/ContentEditor'
import ContentsList from '../pages/admin/components/ContentsList'
import MainLayout from '../components/layout/MainLayout'
import LoginPage from '../pages/auth'
import DashboardPage from '../pages/dashboard'
import DefisPage from '../pages/defis'
import ObjectifsPage from '../pages/objectifs'
import ProfilPage from '../pages/profil'
import ProgressionPage from '../pages/progression'

function UserLayout() {
  const { pathname } = useLocation()
  // "/defis/chl-004" -> "/defis", so the matching nav item stays highlighted.
  const activeHref = `/${pathname.split('/')[1] ?? ''}`

  return (
    <MainLayout activeHref={activeHref}>
      <Outlet />
    </MainLayout>
  )
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<UserLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="objectifs" element={<ObjectifsPage />} />
          <Route path="defis" element={<DefisPage />} />
          <Route path="defis/:challengeId" element={<DefisPage />} />
          <Route path="progression" element={<ProgressionPage />} />
          <Route path="profil" element={<ProfilPage />} />
        </Route>

        <Route path="/admin" element={<AdminPage />}>
          <Route index element={<Navigate to="defis" replace />} />
          <Route path="defis" element={<ChallengesList />} />
          <Route path="defis/nouveau" element={<ChallengeEditor />} />
          <Route path="defis/:challengeId" element={<ChallengeEditor />} />
          <Route path="contenus" element={<ContentsList />} />
          <Route path="contenus/nouveau" element={<ContentEditor />} />
          <Route path="contenus/:contentId" element={<ContentEditor />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

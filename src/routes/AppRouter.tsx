import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import MainLayout from '../components/layout/MainLayout'
import AuthProvider from '../context/AuthProvider'
import AdminPage from '../pages/admin'
import ChallengeEditor from '../pages/admin/components/ChallengeEditor'
import ChallengesList from '../pages/admin/components/ChallengesList'
import ContentEditor from '../pages/admin/components/ContentEditor'
import ContentsList from '../pages/admin/components/ContentsList'
import LoginPage from '../pages/auth'
import DashboardPage from '../pages/dashboard'
import DefisPage from '../pages/defis'
import ObjectifsPage from '../pages/objectifs'
import ProfilPage from '../pages/profil'
import ProgressionPage from '../pages/progression'
import ProtectedRoute from './ProtectedRoute'

function UserPage({ activeHref, children }: { activeHref: string; children: ReactNode }) {
  return (
    <ProtectedRoute role="USER">
      <MainLayout activeHref={activeHref}>{children}</MainLayout>
    </ProtectedRoute>
  )
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<UserPage activeHref="/"><DashboardPage /></UserPage>} />
          <Route path="/objectifs/:goalId?" element={<UserPage activeHref="/objectifs"><ObjectifsPage /></UserPage>} />
          <Route path="/defis/:challengeId?" element={<UserPage activeHref="/defis"><DefisPage /></UserPage>} />
          <Route path="/progression" element={<UserPage activeHref="/progression"><ProgressionPage /></UserPage>} />
          <Route path="/profil" element={<UserPage activeHref="/profil"><ProfilPage /></UserPage>} />
          <Route path="/admin" element={<ProtectedRoute role="FUNCTIONAL_ADMIN"><AdminPage /></ProtectedRoute>}>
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
      </AuthProvider>
    </BrowserRouter>
  )
}

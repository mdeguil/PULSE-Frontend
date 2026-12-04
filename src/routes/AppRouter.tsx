import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AdminPage from '../pages/admin'
import ChallengeEditor from '../pages/admin/components/ChallengeEditor'
import ChallengesList from '../pages/admin/components/ChallengesList'
import ContentEditor from '../pages/admin/components/ContentEditor'
import ContentsList from '../pages/admin/components/ContentsList'
import MainLayout from '../components/layout/MainLayout'
import DefisPage from '../pages/defis'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminPage />}>
          <Route index element={<Navigate to="defis" replace />} />
          <Route path="defis" element={<ChallengesList />} />
          <Route path="defis/nouveau" element={<ChallengeEditor />} />
          <Route path="defis/:challengeId" element={<ChallengeEditor />} />
          <Route path="contenus" element={<ContentsList />} />
          <Route path="contenus/nouveau" element={<ContentEditor />} />
          <Route path="contenus/:contentId" element={<ContentEditor />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

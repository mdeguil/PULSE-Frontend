import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import MainLayout from '../components/layout/MainLayout'
import DefisPage from '../pages/defis'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/defis/:challengeId?"
          element={
            <MainLayout activeHref="/defis">
              <DefisPage />
            </MainLayout>
          }
        />
        <Route path="*" element={<Navigate to="/defis" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

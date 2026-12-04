import MainLayout from './components/layout/MainLayout'
import ObjectifsPage from './pages/objectifs'

export default function App() {
  return (
    <MainLayout activeHref="/objectifs">
      <ObjectifsPage />
    </MainLayout>
  )
}

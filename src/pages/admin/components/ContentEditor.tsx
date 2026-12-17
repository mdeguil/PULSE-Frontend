import { useNavigate, useParams } from 'react-router'
import StateMessage from '../../../components/ui/StateMessage'
import type { ContentInput } from '../../../types/content.types'
import { useAdminData } from '../useAdminData'
import AdminSection from './AdminSection'
import ContentForm from './ContentForm'

export default function ContentEditor() {
  const { contentId } = useParams()
  const navigate = useNavigate()
  const { contents, isLoading, error, saveContent } = useAdminData()
  const content = contents.find((c) => c.contentId === contentId)

  const save = async (input: ContentInput) => {
    await saveContent(input, contentId)
    navigate('/admin/contenus', { state: { message: contentId ? 'Contenu modifié.' : 'Contenu créé.' } })
  }

  return (
    <AdminSection title="Contenus" subtitle="Rédigez et publiez les articles, fiches et conseils.">
      {!contentId && <ContentForm onSave={save} />}
      {contentId && isLoading && <StateMessage>Chargement du contenu…</StateMessage>}
      {contentId && !isLoading && error && <StateMessage>{error}</StateMessage>}
      {contentId && !isLoading && !error && !content && <StateMessage>Ce contenu n’existe pas ou plus.</StateMessage>}
      {content && <ContentForm initial={content} onSave={save} />}
    </AdminSection>
  )
}

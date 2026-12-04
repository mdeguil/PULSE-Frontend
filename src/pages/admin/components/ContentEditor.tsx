import { useNavigate, useParams } from 'react-router'
import { adminApi } from '../../../api/adminApi'
import StateMessage from '../../../components/ui/StateMessage'
import { useApiData } from '../../../hooks/useApiData'
import type { ContentInput } from '../../../types/content.types'
import AdminSection from './AdminSection'
import ContentForm from './ContentForm'

export default function ContentEditor() {
  const { contentId } = useParams()
  const navigate = useNavigate()
  const { data: contents, isLoading, error } = useApiData(adminApi.getContents)
  const content = contents?.find((c) => c.contentId === contentId)

  const save = async (input: ContentInput) => {
    if (contentId) {
      await adminApi.updateContent(contentId, input)
    } else {
      await adminApi.createContent(input)
    }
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

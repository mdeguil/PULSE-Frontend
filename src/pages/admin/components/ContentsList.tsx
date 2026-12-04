import { useNavigate } from 'react-router'
import { adminApi } from '../../../api/adminApi'
import Button from '../../../components/ui/Button'
import DataTable, { type Column } from '../../../components/ui/DataTable'
import LinkButton from '../../../components/ui/LinkButton'
import Notice from '../../../components/ui/Notice'
import StateMessage from '../../../components/ui/StateMessage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { useApiData } from '../../../hooks/useApiData'
import type { Content } from '../../../types/content.types'
import { formatFullDate } from '../../../utils/admin'
import AdminSection from './AdminSection'
import SuccessMessage from './SuccessMessage'

const COLUMNS: Column<Content>[] = [
  { header: 'Titre', width: '31%', render: (c) => <span className="text-[15px] font-bold text-ink">{c.title}</span> },
  { header: 'Type', width: '13%', render: (c) => c.type },
  { header: 'Catégorie', width: '15.5%', render: (c) => c.category },
  { header: 'Statut', width: '16%', render: (c) => <StatusBadge status={c.status} /> },
  { header: 'Mise à jour', render: (c) => formatFullDate(c.updatedAt) },
  { header: 'Actions', align: 'right', render: (c) => <LinkButton to={`/admin/contenus/${c.contentId}`}>Modifier</LinkButton> },
]

export default function ContentsList() {
  const navigate = useNavigate()
  const { data: contents, isLoading, error, reload } = useApiData(adminApi.getContents)

  return (
    <AdminSection
      title="Contenus"
      subtitle="Rédigez et publiez les articles, fiches et conseils."
      action={
        <Button onClick={() => navigate('/admin/contenus/nouveau')} className="px-[23px]">
          <span className="text-[22px] leading-none font-normal" aria-hidden="true">+</span>
          Créer un contenu
        </Button>
      }
    >
      <SuccessMessage />
      {isLoading && <StateMessage>Chargement des contenus…</StateMessage>}
      {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}
      {!isLoading && !error && contents?.length === 0 && <StateMessage>Aucun contenu pour le moment. Créez le premier !</StateMessage>}
      {!isLoading && !error && contents && contents.length > 0 && (
        <DataTable caption="Liste des contenus" columns={COLUMNS} rows={contents} getRowKey={(c) => c.contentId} />
      )}
      <Notice>Un contenu en brouillon (DRAFT) n’est pas visible par les salariés tant qu’il n’est pas publié.</Notice>
    </AdminSection>
  )
}

import { useNavigate } from 'react-router'
import { adminApi } from '../../../api/adminApi'
import Button from '../../../components/ui/Button'
import DataTable, { type Column } from '../../../components/ui/DataTable'
import LinkButton from '../../../components/ui/LinkButton'
import Notice from '../../../components/ui/Notice'
import StateMessage from '../../../components/ui/StateMessage'
import StatusBadge from '../../../components/ui/StatusBadge'
import { useApiData } from '../../../hooks/useApiData'
import type { Challenge } from '../../../types/challenge.types'
import { formatShortDate } from '../../../utils/admin'
import AdminSection from './AdminSection'
import SuccessMessage from './SuccessMessage'

const COLUMNS: Column<Challenge>[] = [
  { header: 'Titre', width: '31%', render: (c) => <span className="text-[15px] font-bold text-ink">{c.title}</span> },
  { header: 'Catégorie', width: '15.5%', render: (c) => c.category },
  { header: 'Statut', width: '18.5%', render: (c) => <StatusBadge status={c.status} /> },
  {
    header: 'Période',
    render: (c) => (
      <>
        {formatShortDate(c.startDate)} <span className="text-[12px]">→</span> {formatShortDate(c.endDate)}
      </>
    ),
  },
  {
    header: 'Actions',
    align: 'right',
    render: (c) => (
      <LinkButton to={`/admin/defis/${c.challengeId}`}>{c.status === 'CLOSED' ? 'Consulter' : 'Modifier'}</LinkButton>
    ),
  },
]

export default function ChallengesList() {
  const navigate = useNavigate()
  const { data: challenges, isLoading, error, reload } = useApiData(adminApi.getChallenges)

  return (
    <AdminSection
      title="Défis"
      subtitle="Créez et animez les défis proposés aux salariés."
      action={
        <Button onClick={() => navigate('/admin/defis/nouveau')} className="px-[23px]">
          <span className="text-[22px] leading-none font-normal" aria-hidden="true">+</span>
          Créer un défi
        </Button>
      }
    >
      <SuccessMessage />
      {isLoading && <StateMessage>Chargement des défis…</StateMessage>}
      {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}
      {!isLoading && !error && challenges?.length === 0 && <StateMessage>Aucun défi pour le moment. Créez le premier !</StateMessage>}
      {!isLoading && !error && challenges && challenges.length > 0 && (
        <DataTable caption="Liste des défis" columns={COLUMNS} rows={challenges} getRowKey={(c) => c.challengeId} />
      )}
      <Notice>L’administration fonctionnelle ne donne aucun accès générique aux objectifs, préférences ou progressions individuelles.</Notice>
    </AdminSection>
  )
}

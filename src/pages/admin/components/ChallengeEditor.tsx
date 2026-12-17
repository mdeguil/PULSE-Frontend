import { useNavigate, useParams } from 'react-router'
import StateMessage from '../../../components/ui/StateMessage'
import type { ChallengeInput } from '../../../types/admin.types'
import { useAdminData } from '../useAdminData'
import AdminSection from './AdminSection'
import ChallengeForm from './ChallengeForm'

export default function ChallengeEditor() {
  const { challengeId } = useParams()
  const navigate = useNavigate()
  const { challenges, isLoading, error, saveChallenge } = useAdminData()
  const challenge = challenges.find((c) => c.challengeId === challengeId)

  const save = async (input: ChallengeInput) => {
    await saveChallenge(input, challengeId)
    navigate('/admin/defis', { state: { message: challengeId ? 'Défi modifié.' : 'Défi créé.' } })
  }

  return (
    <AdminSection title="Défis" subtitle="Créez et animez les défis proposés aux salariés.">
      {!challengeId && <ChallengeForm onSave={save} />}
      {challengeId && isLoading && <StateMessage>Chargement du défi…</StateMessage>}
      {challengeId && !isLoading && error && <StateMessage>{error}</StateMessage>}
      {challengeId && !isLoading && !error && !challenge && <StateMessage>Ce défi n’existe pas ou plus.</StateMessage>}
      {challenge && <ChallengeForm initial={challenge} onSave={save} />}
    </AdminSection>
  )
}

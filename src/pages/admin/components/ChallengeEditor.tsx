import { useNavigate, useParams } from 'react-router'
import { adminApi } from '../../../api/adminApi'
import StateMessage from '../../../components/ui/StateMessage'
import { useApiData } from '../../../hooks/useApiData'
import type { ChallengeInput } from '../../../types/admin.types'
import AdminSection from './AdminSection'
import ChallengeForm from './ChallengeForm'

export default function ChallengeEditor() {
  const { challengeId } = useParams()
  const navigate = useNavigate()
  const { data: challenges, isLoading, error } = useApiData(adminApi.getChallenges)
  const challenge = challenges?.find((c) => c.challengeId === challengeId)

  const save = async (input: ChallengeInput) => {
    if (challengeId) {
      await adminApi.updateChallenge(challengeId, input)
    } else {
      await adminApi.createChallenge(input)
    }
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

import { useNavigate, useParams } from 'react-router'
import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import StateMessage from '../../components/ui/StateMessage'
import { useChallenges } from '../../hooks/useChallenges'
import { findActiveParticipation } from '../../utils/challenge'
import ChallengeDetail from './components/ChallengeDetail'
import ChallengeListItem from './components/ChallengeListItem'
import './defis.css'

export default function DefisPage() {
  const { challengeId } = useParams()
  const navigate = useNavigate()
  const { challenges, participations, isLoading, error, reload, join, leave } = useChallenges()

  const selected = challenges.find((c) => c.challengeId === challengeId)

  const toggleChallenge = (id: string) => navigate(id === challengeId ? '/defis' : `/defis/${id}`)

  return (
    <>
      <PageHeader title="Défis" highlight="disponibles" subtitle="Relevez des défis à votre rythme, sans compétition." />

      <div className="mt-[27px]">
        {isLoading && <StateMessage>Chargement des défis…</StateMessage>}
        {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}
        {!isLoading && !error && challenges.length === 0 && (
          <StateMessage>Aucun défi n’est proposé pour le moment. Revenez bientôt !</StateMessage>
        )}

        {!isLoading && !error && challenges.length > 0 && (
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[473fr_490fr]">
            <ul className="flex flex-col gap-3" aria-label="Liste des défis">
              {challenges.map((challenge) => (
                <li key={challenge.challengeId}>
                  <ChallengeListItem
                    challenge={challenge}
                    isSelected={challenge.challengeId === challengeId}
                    onSelect={() => toggleChallenge(challenge.challengeId)}
                  />
                </li>
              ))}
            </ul>

            {challengeId &&
              (selected ? (
                <ChallengeDetail
                  key={selected.challengeId}
                  challenge={selected}
                  isJoined={Boolean(findActiveParticipation(participations, selected.challengeId))}
                  onJoin={() => join(selected.challengeId)}
                  onLeave={() => leave(selected.challengeId)}
                />
              ) : (
                <StateMessage>Ce défi n’existe pas ou plus.</StateMessage>
              ))}
          </div>
        )}
      </div>
    </>
  )
}

import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Button from '../../components/ui/Button'
import HandwrittenNote from '../../components/ui/HandwrittenNote'
import PageHeader from '../../components/ui/PageHeader'
import StateMessage from '../../components/ui/StateMessage'
import { useGoals } from '../../hooks/useGoals'
import type { GoalInput } from '../../types/goal.types'
import GoalDetail from './components/GoalDetail'
import ObjectiveCard from './components/ObjectiveCard'
import ObjectiveForm from './components/ObjectiveForm'
import './objectifs.css'

const NEW_GOAL = 'nouveau'

export default function ObjectifsPage() {
  const { goalId } = useParams()
  const navigate = useNavigate()
  const { goals, isLoading, error, reload, save, updateProgress, suspend, close } = useGoals()
  const [createdId, setCreatedId] = useState<string | null>(null)

  const isCreating = goalId === NEW_GOAL
  const selected = goals.find((g) => g.goalId === goalId)

  const toggleGoal = (id: string) => navigate(id === goalId ? '/objectifs' : `/objectifs/${id}`)
  const startNewObjective = () => navigate(`/objectifs/${NEW_GOAL}`)

  const create = async (input: GoalInput) => {
    const created = await save(input)
    setCreatedId(created.goalId)
    navigate(`/objectifs/${created.goalId}`)
  }

  return (
    <>
      <PageHeader
        title="Mes"
        highlight="objectifs"
        subtitle="Petit à petit, chaque pas compte."
        action={
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <span className="objectives-hint">
                <HandwrittenNote className="text-[21px]">un à la fois, c’est très bien</HandwrittenNote>
                <svg className="objectives-hint__arrow text-brand" viewBox="0 0 64 30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M2 8c14-6 34-6 44 4s8 14 8 14" />
                  <path d="M47 21l7 6 4-9" />
                </svg>
              </span>
            </div>
            <Button onClick={startNewObjective} className="px-[23px]">
              <span className="text-[22px] leading-none font-normal" aria-hidden="true">+</span>
              Nouvel objectif
            </Button>
          </div>
        }
      />

      <div className="mt-[27px] grid grid-cols-1 items-start gap-6 md:grid-cols-[549fr_415fr]">
        <section className="flex flex-col gap-3.5" aria-label="Liste de mes objectifs">
          {isLoading && <StateMessage>Chargement de vos objectifs…</StateMessage>}
          {!isLoading && error && (
            <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>
          )}
          {!isLoading && !error && !goals.some((g) => g.status === 'ACTIVE') && (
            <StateMessage action={<Button onClick={startNewObjective}>Créer un objectif</Button>}>
              Aucun objectif actif pour le moment. Lancez-vous avec un nouvel objectif !
            </StateMessage>
          )}
          {!isLoading &&
            !error &&
            goals.map((goal) => (
              <ObjectiveCard
                key={goal.goalId}
                goal={goal}
                isSelected={goal.goalId === goalId}
                onSelect={() => toggleGoal(goal.goalId)}
              />
            ))}
        </section>

        {!isLoading && !error && isCreating && <ObjectiveForm goal={null} onSave={create} onCancel={() => navigate('/objectifs')} />}
        {!isLoading &&
          !error &&
          goalId &&
          !isCreating &&
          (selected ? (
            <GoalDetail
              key={selected.goalId}
              goal={selected}
              notice={selected.goalId === createdId ? 'Objectif créé.' : undefined}
              onSave={(input) => save(input, selected)}
              onUpdateProgress={(value) => updateProgress(selected.goalId, value)}
              onSuspend={() => suspend(selected.goalId)}
              onClose={() => close(selected.goalId)}
            />
          ) : (
            <StateMessage>Cet objectif n’existe pas ou plus.</StateMessage>
          ))}
      </div>
    </>
  )
}

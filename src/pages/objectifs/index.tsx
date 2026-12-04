import { useRef, useState } from 'react'
import Button from '../../components/ui/Button'
import HandwrittenNote from '../../components/ui/HandwrittenNote'
import PageHeader from '../../components/ui/PageHeader'
import StateMessage from '../../components/ui/StateMessage'
import { useMyObjectives } from '../../hooks/useMyObjectives'
import type { ObjectiveDraft } from '../../types/challenge.types'
import ObjectiveCard from './components/ObjectiveCard'
import ObjectiveForm from './components/ObjectiveForm'
import './objectifs.css'

export default function ObjectifsPage() {
  const { objectives, isLoading, error, reload, save } = useMyObjectives()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [formKey, setFormKey] = useState(0)
  const labelRef = useRef<HTMLInputElement>(null)

  const selected = objectives.find((p) => p.participationId === selectedId) ?? null

  const startNewObjective = () => {
    setSelectedId(null)
    setFormKey((key) => key + 1)
    requestAnimationFrame(() => labelRef.current?.focus())
  }

  const selectObjective = (participationId: string) => {
    setSelectedId(participationId)
    setFormKey((key) => key + 1)
  }

  const handleSave = async (draft: ObjectiveDraft) => {
    const saved = await save(draft, selected?.participationId)
    setSelectedId(saved.participationId)
  }

  return (
    <>
      <PageHeader
        title="Mes"
        highlight="objectifs"
        subtitle="Petit à petit, chaque pas compte."
        action={
          <div className="flex items-center gap-2">
            <span className="objectives-hint">
              <HandwrittenNote className="text-[21px]">un à la fois, c’est très bien</HandwrittenNote>
              <svg className="objectives-hint__arrow text-brand" viewBox="0 0 64 30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M2 8c14-6 34-6 44 4s8 14 8 14" />
                <path d="M47 21l7 6 4-9" />
              </svg>
            </span>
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
          {!isLoading && !error && objectives.length === 0 && (
            <StateMessage>Vous n’avez encore aucun objectif. Lancez-vous avec un premier objectif !</StateMessage>
          )}
          {!isLoading &&
            !error &&
            objectives.map((participation) => (
              <ObjectiveCard
                key={participation.participationId}
                participation={participation}
                isSelected={participation.participationId === selectedId}
                onSelect={
                  participation.challenge.status === 'CLOSED'
                    ? undefined
                    : () => selectObjective(participation.participationId)
                }
              />
            ))}
        </section>

        <ObjectiveForm
          key={formKey}
          participation={selected}
          labelRef={labelRef}
          onSave={handleSave}
        />
      </div>
    </>
  )
}

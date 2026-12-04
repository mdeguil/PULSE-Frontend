import type { ObjectiveDraft } from '../types/challenge.types'
import { useParticipations } from './useParticipations'

export function useMyObjectives() {
  const { participations, isLoading, error, reload, saveObjective } = useParticipations()

  const objectives = participations.filter((p) => p.status !== 'LEFT')

  const save = async (draft: ObjectiveDraft, participationId?: string) => saveObjective(draft, participationId)

  return { objectives, isLoading, error, reload, save }
}

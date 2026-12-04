import { useCallback, useEffect, useState } from 'react'
import { challengeApi } from '../api/challengeApi'
import { participationApi } from '../api/participationApi'
import type { Challenge, Participation } from '../types/challenge.types'
import { getErrorMessage } from '../utils/errorMessages'

export function useChallenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [participations, setParticipations] = useState<Participation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchChallenges = useCallback(() => {
    Promise.all([challengeApi.getAll(), participationApi.getMine()])
      .then(([challengeList, participationList]) => {
        setChallenges(challengeList)
        setParticipations(participationList)
        setError(null)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(fetchChallenges, [fetchChallenges])

  const reload = () => {
    setIsLoading(true)
    fetchChallenges()
  }

  const upsertParticipation = (participation: Participation) => {
    setParticipations((list) => [
      ...list.filter((p) => p.participationId !== participation.participationId),
      participation,
    ])
  }

  const join = async (challengeId: string) => upsertParticipation(await challengeApi.join(challengeId))

  const leave = async (challengeId: string) => upsertParticipation(await challengeApi.leave(challengeId))

  return { challenges, participations, isLoading, error, reload, join, leave }
}

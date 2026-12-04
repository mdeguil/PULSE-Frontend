import { useCallback, useEffect, useState } from 'react'
import { challengeApi } from '../api/challengeApi'
import type { Challenge } from '../types/challenge.types'
import { getErrorMessage } from '../utils/errorMessages'
import { useParticipations } from './useParticipations'

export function useChallenges() {
  const { participations, isLoading: participationsLoading, error: participationsError, join, leave } = useParticipations()
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchChallenges = useCallback(() => {
    challengeApi
      .getAll()
      .then((list) => {
        setChallenges(list)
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

  const findChallenge = (challengeId: string) => {
    const challenge = challenges.find((c) => c.challengeId === challengeId)
    if (!challenge) {
      throw new Error(`Unknown challenge ${challengeId}`)
    }
    return challenge
  }

  return {
    challenges,
    participations,
    isLoading: isLoading || participationsLoading,
    error: error ?? participationsError,
    reload,
    join: async (challengeId: string) => {
      join(findChallenge(challengeId))
    },
    leave: async (challengeId: string) => {
      leave(challengeId)
    },
  }
}

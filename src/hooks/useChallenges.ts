import { challengeApi } from '../api/challengeApi'
import { goalApi } from '../api/goalApi'
import type { Challenge } from '../types/challenge.types'
import { useApiData } from './useApiData'

async function createChallengeGoal(challenge: Challenge) {
  const goals = await goalApi.getMine()
  const exists = goals.some(
    (goal) => goal.status === 'ACTIVE' && goal.label === challenge.title && goal.category === challenge.category,
  )
  if (exists) {
    return
  }
  await goalApi.create({
    label: challenge.title,
    category: challenge.category,
    targetValue: challenge.targetValue,
    unit: challenge.unit,
    startDate: challenge.startDate,
    endDate: challenge.endDate,
  })
}

export function useChallenges() {
  const { data, setData, isLoading, error, reload } = useApiData(challengeApi.getAll)
  const challenges = data ?? []

  const refresh = async (challengeId: string) => {
    const updated = await challengeApi.get(challengeId)
    setData((list) => (list ?? []).map((c) => (c.challengeId === challengeId ? updated : c)))
  }

  return {
    challenges,
    isLoading,
    error,
    reload,
    join: async (challengeId: string) => {
      const challenge = challenges.find((c) => c.challengeId === challengeId)
      await challengeApi.join(challengeId)
      if (challenge) {
        await createChallengeGoal(challenge)
      }
      await refresh(challengeId)
    },
    leave: async (challengeId: string) => {
      await challengeApi.leave(challengeId)
      await refresh(challengeId)
    },
  }
}

import { goalApi } from '../api/goalApi'
import type { Goal, GoalInput } from '../types/goal.types'
import { useApiData } from './useApiData'

export function useGoals() {
  const { data, setData, isLoading, error, reload } = useApiData(goalApi.getMine)

  const replace = (saved: Goal) => {
    setData((list) => (list ?? []).map((g) => (g.goalId === saved.goalId ? saved : g)))
    return saved
  }

  const save = async (input: GoalInput, goal?: Goal) => {
    if (goal) {
      return replace(await goalApi.update(goal.goalId, { ...input, startDate: goal.startDate, endDate: goal.endDate }))
    }
    const created = await goalApi.create(input)
    setData((list) => [...(list ?? []), created])
    return created
  }

  return {
    goals: data ?? [],
    isLoading,
    error,
    reload,
    save,
    updateProgress: async (goalId: string, currentValue: number) => replace(await goalApi.updateProgress(goalId, currentValue)),
    suspend: async (goalId: string) => replace(await goalApi.suspend(goalId)),
    close: async (goalId: string) => replace(await goalApi.close(goalId)),
  }
}

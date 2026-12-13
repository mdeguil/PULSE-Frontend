import { adminApi } from '../api/adminApi'
import type { ChallengeInput } from '../types/admin.types'
import type { ContentInput } from '../types/content.types'
import { useApiData } from './useApiData'

const fetchAdminData = () =>
  Promise.all([adminApi.getChallenges(), adminApi.getContents()]).then(([challenges, contents]) => ({ challenges, contents }))

export function useAdminStore() {
  const { data, setData, isLoading, error, reload } = useApiData(fetchAdminData)

  const saveChallenge = async (input: ChallengeInput, challengeId?: string) => {
    const saved = challengeId ? await adminApi.updateChallenge(challengeId, input) : await adminApi.createChallenge(input)
    setData((current) => {
      const challenges = current?.challenges ?? []
      return {
        contents: current?.contents ?? [],
        challenges: challengeId ? challenges.map((c) => (c.challengeId === challengeId ? saved : c)) : [...challenges, saved],
      }
    })
  }

  const saveContent = async (input: ContentInput, contentId?: string) => {
    const saved = contentId ? await adminApi.updateContent(contentId, input) : await adminApi.createContent(input)
    setData((current) => {
      const contents = current?.contents ?? []
      return {
        challenges: current?.challenges ?? [],
        contents: contentId ? contents.map((c) => (c.contentId === contentId ? saved : c)) : [...contents, saved],
      }
    })
  }

  return {
    challenges: data?.challenges ?? [],
    contents: data?.contents ?? [],
    isLoading,
    error,
    reload,
    saveChallenge,
    saveContent,
  }
}

export type AdminStore = ReturnType<typeof useAdminStore>

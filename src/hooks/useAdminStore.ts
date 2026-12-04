import { useCallback, useEffect, useState } from 'react'
import { adminApi } from '../api/adminApi'
import type { ChallengeInput } from '../types/admin.types'
import type { Challenge } from '../types/challenge.types'
import type { Content, ContentInput } from '../types/content.types'
import { getErrorMessage } from '../utils/errorMessages'
import { nextId } from '../utils/ids'

export function useAdminStore(authorId: string) {
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [contents, setContents] = useState<Content[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(() => {
    Promise.all([adminApi.getChallenges(), adminApi.getContents()])
      .then(([challengeList, contentList]) => {
        setChallenges(challengeList)
        setContents(contentList)
        setError(null)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(fetchData, [fetchData])

  const reload = () => {
    setIsLoading(true)
    fetchData()
  }

  const saveChallenge = (input: ChallengeInput, challengeId?: string) => {
    if (challengeId) {
      setChallenges((list) => list.map((c) => (c.challengeId === challengeId ? { ...c, ...input } : c)))
      return
    }
    const challenge: Challenge = { ...input, challengeId: nextId('chl', challenges.map((c) => c.challengeId)) }
    setChallenges((list) => [...list, challenge])
  }

  const saveContent = (input: ContentInput, contentId?: string) => {
    const now = new Date().toISOString()
    if (contentId) {
      setContents((list) =>
        list.map((c) =>
          c.contentId === contentId
            ? { ...c, ...input, publishedAt: input.status === 'PUBLISHED' ? (c.publishedAt ?? now) : null, updatedAt: now }
            : c,
        ),
      )
      return
    }
    const content: Content = {
      ...input,
      contentId: nextId('cnt', contents.map((c) => c.contentId)),
      publishedAt: input.status === 'PUBLISHED' ? now : null,
      updatedAt: now,
      authorId,
    }
    setContents((list) => [...list, content])
  }

  return { challenges, contents, isLoading, error, reload, saveChallenge, saveContent }
}

export type AdminStore = ReturnType<typeof useAdminStore>

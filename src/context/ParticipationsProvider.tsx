import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { ApiError } from '../api/apiError'
import { participationApi } from '../api/participationApi'
import type { Challenge, ObjectiveDraft, Participation } from '../types/challenge.types'
import { findActiveParticipation } from '../utils/challenge'
import { getErrorMessage } from '../utils/errorMessages'
import { nextId } from '../utils/ids'
import { ParticipationsContext } from './participationsContext'

export default function ParticipationsProvider({ children }: { children: ReactNode }) {
  const [participations, setParticipations] = useState<Participation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchParticipations = useCallback(() => {
    participationApi
      .getMine()
      .then((list) => {
        setParticipations(list)
        setError(null)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(fetchParticipations, [fetchParticipations])

  const reload = () => {
    setIsLoading(true)
    fetchParticipations()
  }

  const newParticipationId = () => nextId('part', participations.map((p) => p.participationId))

  const join = (challenge: Challenge) => {
    if (challenge.status !== 'OPEN') {
      throw new ApiError(409, 'CHALLENGE_NOT_JOINABLE')
    }
    const active = findActiveParticipation(participations, challenge.challengeId)
    if (active) {
      return active
    }
    const participation: Participation = {
      participationId: newParticipationId(),
      challenge,
      joinedAt: new Date().toISOString(),
      progressValue: 0,
      status: 'ACTIVE',
    }
    setParticipations((list) => [...list, participation])
    return participation
  }

  const leave = (challengeId: string) => {
    const active = findActiveParticipation(participations, challengeId)
    if (!active) {
      throw new ApiError(409, 'PARTICIPATION_NOT_ACTIVE')
    }
    const left: Participation = { ...active, status: 'LEFT' }
    setParticipations((list) => list.map((p) => (p.participationId === active.participationId ? left : p)))
    return left
  }

  const saveObjective = (draft: ObjectiveDraft, participationId?: string) => {
    const current = participations.find((p) => p.participationId === participationId)
    if (current) {
      if (current.challenge.status === 'CLOSED') {
        throw new ApiError(409, 'GOAL_NOT_MODIFIABLE')
      }
      const updated = { ...current, challenge: { ...current.challenge, ...draft } }
      setParticipations((list) => list.map((p) => (p.participationId === current.participationId ? updated : p)))
      return updated
    }
    const today = new Date().toISOString()
    const created: Participation = {
      participationId: newParticipationId(),
      joinedAt: today,
      progressValue: 0,
      status: 'ACTIVE',
      challenge: {
        challengeId: nextId('chl', participations.map((p) => p.challenge.challengeId)),
        description: '',
        startDate: today.slice(0, 10),
        endDate: today.slice(0, 10),
        status: 'OPEN',
        ...draft,
      },
    }
    setParticipations((list) => [...list, created])
    return created
  }

  return (
    <ParticipationsContext.Provider value={{ participations, isLoading, error, reload, join, leave, saveObjective }}>
      {children}
    </ParticipationsContext.Provider>
  )
}

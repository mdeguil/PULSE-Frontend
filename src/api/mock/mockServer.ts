import challengesData from '../../mocks/challenges.json'
import meData from '../../mocks/me.json'
import participationsData from '../../mocks/participations.json'
import type { Participation, ObjectiveDraft } from '../../types/challenge.types'
import type { Challenge } from '../../types/challenge.types'
import meData from '../../mocks/me.json'
import participationsData from '../../mocks/participations.json'
import type { Participation, ObjectiveDraft } from '../../types/challenge.types'
import type { CurrentUser } from '../../types/user.types'
import { ApiError } from '../apiError'
import type { HttpMethod } from '../apiClient'

const MOCK_DELAY_MS = 300

let participations = structuredClone(participationsData) as Participation[]
let nextId = participations.length + 1
const challenges = challengesData as Challenge[]

type Handler = (params: string[], body: unknown) => unknown

const routes: { method: HttpMethod; pattern: RegExp; handler: Handler }[] = [
  { method: 'GET', pattern: /^\/me$/, handler: () => meData as CurrentUser },
  { method: 'GET', pattern: /^\/me\/participations$/, handler: () => participations },
  { method: 'GET', pattern: /^\/challenges$/, handler: () => challenges },
  { method: 'POST', pattern: /^\/challenges\/([\w-]+)\/join$/, handler: ([id]) => joinChallenge(id) },
  { method: 'POST', pattern: /^\/challenges\/([\w-]+)\/leave$/, handler: ([id]) => leaveChallenge(id) },
  { method: 'POST', pattern: /^\/me\/participations$/, handler: (_, body) => createParticipation(body as ObjectiveDraft) },
  {
    method: 'PUT',
    pattern: /^\/me\/participations\/([\w-]+)$/,
    handler: ([id], body) => updateParticipation(id, body as ObjectiveDraft),
  },
]

function createParticipation(draft: ObjectiveDraft): Participation {
  const id = String(nextId++).padStart(3, '0')
  const today = new Date().toISOString()
  const participation: Participation = {
    participationId: `part-${id}`,
    joinedAt: today,
    progressValue: 0,
    status: 'ACTIVE',
    challenge: {
      challengeId: `chl-${id}`,
      description: '',
      startDate: today.slice(0, 10),
      endDate: today.slice(0, 10),
      status: 'OPEN',
      ...draft,
    },
  }
  participations = [...participations, participation]
  return participation
}

function updateParticipation(id: string, draft: ObjectiveDraft): Participation {
  const current = participations.find((p) => p.participationId === id)
  if (!current) {
    throw new ApiError(404, 'NOT_FOUND')
  }
  if (current.challenge.status === 'CLOSED') {
    throw new ApiError(409, 'GOAL_NOT_MODIFIABLE')
  }
  const updated = { ...current, challenge: { ...current.challenge, ...draft } }
  participations = participations.map((p) => (p.participationId === id ? updated : p))
  return updated
}

function findActiveParticipation(challengeId: string) {
  return participations.find((p) => p.challenge.challengeId === challengeId && p.status === 'ACTIVE')
}

function joinChallenge(challengeId: string): Participation {
  const challenge = challenges.find((c) => c.challengeId === challengeId)
  if (!challenge) {
    throw new ApiError(404, 'NOT_FOUND')
  }
  if (challenge.status !== 'OPEN') {
    throw new ApiError(409, 'CHALLENGE_NOT_JOINABLE')
  }
  const active = findActiveParticipation(challengeId)
  if (active) {
    return active
  }
  const participation: Participation = {
    participationId: `part-${String(nextId++).padStart(3, '0')}`,
    challenge,
    joinedAt: new Date().toISOString(),
    progressValue: 0,
    status: 'ACTIVE',
  }
  participations = [...participations, participation]
  return participation
}

function leaveChallenge(challengeId: string): Participation {
  const active = findActiveParticipation(challengeId)
  if (!active) {
    throw new ApiError(409, 'PARTICIPATION_NOT_ACTIVE')
  }
  const left: Participation = { ...active, status: 'LEFT' }
  participations = participations.map((p) => (p.participationId === active.participationId ? left : p))
  return left
}

export async function mockRequest<T>(method: HttpMethod, path: string, body?: unknown): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS))

  for (const route of routes) {
    const match = route.method === method ? path.match(route.pattern) : null
    if (match) {
      return structuredClone(route.handler(match.slice(1), body)) as T
    }
  }
  throw new ApiError(404, 'NOT_FOUND')
}

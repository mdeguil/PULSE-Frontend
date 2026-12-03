import meData from '../../mocks/me.json'
import participationsData from '../../mocks/participations.json'
import preferencesData from '../../mocks/preferences.json'
import progressData from '../../mocks/progress.json'
import type { Participation, ObjectiveDraft } from '../../types/challenge.types'
import type { CurrentUser } from '../../types/user.types'
import { ApiError } from '../apiError'
import type { HttpMethod } from '../apiClient'

const MOCK_DELAY_MS = 300

let participations = structuredClone(participationsData) as Participation[]
let nextId = participations.length + 1

type Handler = (params: string[], body: unknown) => unknown

const routes: { method: HttpMethod; pattern: RegExp; handler: Handler }[] = [
  { method: 'GET', pattern: /^\/me$/, handler: () => meData as CurrentUser },
  { method: 'GET', pattern: /^\/me\/participations$/, handler: () => participations },
  { method: 'GET', pattern: /^\/me\/progress$/, handler: () => progressData },
  { method: 'GET', pattern: /^\/me\/preferences$/, handler: () => preferencesData },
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

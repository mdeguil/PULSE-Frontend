import meData from '../../mocks/me.json'
import participationsData from '../../mocks/participations.json'
import preferencesData from '../../mocks/preferences.json'
import progressData from '../../mocks/progress.json'
import adminData from '../../mocks/admin.json'
import challengesData from '../../mocks/challenges.json'
import contentsData from '../../mocks/contents.json'
import meData from '../../mocks/me.json'
import participationsData from '../../mocks/participations.json'
import type { Participation, ObjectiveDraft } from '../../types/challenge.types'
import type { Challenge } from '../../types/challenge.types'
import type { CurrentUser } from '../../types/user.types'
import type { ChallengeInput } from '../../types/admin.types'
import type { Content, ContentInput } from '../../types/content.types'
import { MOCK_ROLE } from '../../constants/config'
import meData from '../../mocks/me.json'
import participationsData from '../../mocks/participations.json'
import type { Participation, ObjectiveDraft } from '../../types/challenge.types'
import type { CurrentUser } from '../../types/user.types'
import { ApiError } from '../apiError'
import type { HttpMethod } from '../apiClient'

const MOCK_DELAY_MS = 300

let participations = structuredClone(participationsData) as Participation[]
let nextId = participations.length + 1
let challenges = structuredClone(challengesData) as Challenge[]
let contents = structuredClone(contentsData) as Content[]
const currentUser = (MOCK_ROLE === 'FUNCTIONAL_ADMIN' ? adminData : meData) as CurrentUser

type Handler = (params: string[], body: unknown) => unknown

const routes: { method: HttpMethod; pattern: RegExp; handler: Handler }[] = [
  { method: 'GET', pattern: /^\/me$/, handler: () => meData as CurrentUser },
  { method: 'GET', pattern: /^\/me\/participations$/, handler: () => participations },
  { method: 'GET', pattern: /^\/me\/progress$/, handler: () => progressData },
  { method: 'GET', pattern: /^\/me\/preferences$/, handler: () => preferencesData },
  { method: 'GET', pattern: /^\/me$/, handler: () => currentUser },
  { method: 'GET', pattern: /^\/me\/participations$/, handler: () => participations },
  { method: 'GET', pattern: /^\/challenges$/, handler: () => challenges },
  { method: 'GET', pattern: /^\/admin\/challenges$/, handler: () => asAdmin(() => challenges) },
  { method: 'POST', pattern: /^\/admin\/challenges$/, handler: (_, body) => asAdmin(() => createChallenge(body as ChallengeInput)) },
  {
    method: 'PUT',
    pattern: /^\/admin\/challenges\/([\w-]+)$/,
    handler: ([id], body) => asAdmin(() => updateChallenge(id, body as ChallengeInput)),
  },
  { method: 'GET', pattern: /^\/admin\/contents$/, handler: () => asAdmin(() => contents) },
  { method: 'POST', pattern: /^\/admin\/contents$/, handler: (_, body) => asAdmin(() => createContent(body as ContentInput)) },
  {
    method: 'PUT',
    pattern: /^\/admin\/contents\/([\w-]+)$/,
    handler: ([id], body) => asAdmin(() => updateContent(id, body as ContentInput)),
  },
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

function asAdmin<T>(handler: () => T): T {
  if (currentUser.role !== 'FUNCTIONAL_ADMIN') {
    throw new ApiError(403, 'ACCESS_DENIED')
  }
  return handler()
}

function nextRecordId(prefix: string, ids: string[]): string {
  const max = Math.max(0, ...ids.map((id) => Number(id.split('-')[1])))
  return `${prefix}-${String(max + 1).padStart(3, '0')}`
}

function createChallenge(input: ChallengeInput): Challenge {
  const challenge: Challenge = { ...input, challengeId: nextRecordId('chl', challenges.map((c) => c.challengeId)) }
  challenges = [...challenges, challenge]
  return challenge
}

function updateChallenge(id: string, input: ChallengeInput): Challenge {
  const current = challenges.find((c) => c.challengeId === id)
  if (!current) {
    throw new ApiError(404, 'NOT_FOUND')
  }
  if (current.status === 'CLOSED') {
    throw new ApiError(409, 'INVALID_STATUS_TRANSITION')
  }
  const updated = { ...current, ...input }
  challenges = challenges.map((c) => (c.challengeId === id ? updated : c))
  return updated
}

function createContent(input: ContentInput): Content {
  const now = new Date().toISOString()
  const content: Content = {
    ...input,
    contentId: nextRecordId('cnt', contents.map((c) => c.contentId)),
    publishedAt: input.status === 'PUBLISHED' ? now : null,
    updatedAt: now,
    authorId: currentUser.userId,
  }
  contents = [...contents, content]
  return content
}

function updateContent(id: string, input: ContentInput): Content {
  const current = contents.find((c) => c.contentId === id)
  if (!current) {
    throw new ApiError(404, 'NOT_FOUND')
  }
  const now = new Date().toISOString()
  const updated: Content = {
    ...current,
    ...input,
    publishedAt: input.status === 'PUBLISHED' ? (current.publishedAt ?? now) : null,
    updatedAt: now,
  }
  contents = contents.map((c) => (c.contentId === id ? updated : c))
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

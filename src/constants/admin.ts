import type { ChallengeStatus } from '../types/challenge.types'
import type { ContentStatus, ContentType } from '../types/content.types'

export const CHALLENGE_STATUSES: ChallengeStatus[] = ['OPEN', 'UPCOMING', 'CLOSED']

export const CONTENT_TYPES: ContentType[] = ['ARTICLE', 'FICHE', 'CONSEIL']

export const CONTENT_STATUSES: ContentStatus[] = ['DRAFT', 'PUBLISHED']

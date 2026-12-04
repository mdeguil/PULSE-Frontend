import type { Category } from './challenge.types'

export type ContentType = 'ARTICLE' | 'FICHE' | 'CONSEIL'

export type ContentStatus = 'DRAFT' | 'PUBLISHED'

export interface Content {
  contentId: string
  title: string
  type: ContentType
  category: Category
  status: ContentStatus
  publishedAt: string | null
  updatedAt: string
  authorId: string
}

export type ContentInput = Pick<Content, 'title' | 'type' | 'category' | 'status'>

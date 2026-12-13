import type { Category } from './challenge.types'

export type GoalStatus = 'ACTIVE' | 'SUSPENDED' | 'CLOSED'

export interface Goal {
  goalId: string
  category: Category
  label: string
  targetValue: number
  currentValue: number
  unit: string
  status: GoalStatus
  startDate: string | null
  endDate: string | null
}

export type GoalInput = Pick<Goal, 'label' | 'category' | 'targetValue' | 'unit'>

export type GoalRequest = GoalInput & Partial<Pick<Goal, 'startDate' | 'endDate'>>

import type { Goal } from '../types/goal.types'
import { formatNumber, getBaseUnit } from './format'

const HIDDEN_VALUE_UNITS = ['pas']

export function getProgressRatio({ currentValue, targetValue }: Goal): number {
  return Math.min(currentValue / targetValue, 1)
}

export function isGoalReached(goal: Goal): boolean {
  return goal.currentValue >= goal.targetValue
}

export function formatProgressValue({ currentValue, targetValue, unit }: Goal): string {
  const baseUnit = getBaseUnit(unit)
  const suffix = HIDDEN_VALUE_UNITS.includes(baseUnit) ? '' : ` ${baseUnit}`
  return `${formatNumber(currentValue)} / ${formatNumber(targetValue)}${suffix}`
}

function formatRemaining(remaining: number, unit: string): string {
  if (unit === 'h') return `${Math.round(remaining * 60)} minutes`
  if (unit === 'min') return `${formatNumber(remaining)} minutes`
  return `${formatNumber(remaining)} ${unit}`
}

export function getProgressHint(goal: Goal): string {
  const remaining = formatRemaining(goal.targetValue - goal.currentValue, getBaseUnit(goal.unit))

  if (goal.category === 'SOMMEIL') return `Plus que ${remaining} de sommeil`
  if (getProgressRatio(goal) >= 0.75) return `Encore ${remaining}, vous y êtes presque`
  return `Encore ${remaining}, continuez comme ça`
}

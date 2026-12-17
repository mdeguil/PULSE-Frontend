import type { ChallengeStatus, ParticipationStatus } from '../../types/challenge.types'
import type { ContentStatus } from '../../types/content.types'
import type { GoalStatus } from '../../types/goal.types'

export type Status = ChallengeStatus | ParticipationStatus | ContentStatus | GoalStatus

const STATUS_STYLES: Record<Status, string> = {
  OPEN: 'bg-surface text-brand',
  ACTIVE: 'bg-surface text-brand',
  UPCOMING: 'border border-brand bg-white text-ink',
  SUSPENDED: 'border border-brand bg-white text-ink',
  CLOSED: 'bg-muted-surface text-ink-muted',
  LEFT: 'bg-muted-surface text-ink-muted',
  COMPLETED: 'bg-muted-surface text-ink-muted',
  PUBLISHED: 'bg-surface text-brand',
  DRAFT: 'bg-muted-surface text-ink-muted',
}

interface StatusBadgeProps {
  status: Status
  onSurface?: boolean
}

export default function StatusBadge({ status, onSurface = false }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center gap-2 px-2.5 text-[11px] font-medium tracking-wide ${STATUS_STYLES[status]} ${onSurface ? 'bg-white' : ''}`}
    >
      <span className="size-1.5 bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}

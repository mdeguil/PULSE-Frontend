import type { ChallengeStatus, ParticipationStatus } from '../../types/challenge.types'

type Status = ChallengeStatus | ParticipationStatus

const MUTED_STATUSES: Status[] = ['CLOSED', 'LEFT', 'UPCOMING']

export default function StatusBadge({ status }: { status: Status }) {
  const isMuted = MUTED_STATUSES.includes(status)

  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center gap-2 px-2.5 text-[11px] font-medium tracking-wide ${isMuted ? 'bg-muted-surface text-ink-muted' : 'bg-surface text-brand'}`}
    >
      <span className="size-1.5 bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}

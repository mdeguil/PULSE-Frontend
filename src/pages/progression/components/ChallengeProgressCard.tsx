import StatusBadge from '../../../components/ui/StatusBadge'
import type { Challenge, Participation } from '../../../types/challenge.types'
import { formatNumber, getBaseUnit } from '../../../utils/format'

const STATUS_ORDER = { ACTIVE: 0, COMPLETED: 1, LEFT: 2 }

interface ChallengeProgressCardProps {
  participations: Participation[]
  challenges: Challenge[]
}

export default function ChallengeProgressCard({ participations, challenges }: ChallengeProgressCardProps) {
  const sorted = [...participations].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status])

  return (
    <article className="flex flex-col bg-white px-[25px] pt-[26px] pb-[28px] shadow-card">
      <h2 className="text-[13px] font-semibold text-ink-muted">Mes participations aux défis</h2>
      {sorted.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-4">
          {sorted.map((participation) => {
            const challenge = challenges.find((c) => c.challengeId === participation.challengeId)
            return (
              <li key={participation.participationId} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[16px] font-bold text-ink">{participation.challengeTitle}</p>
                  <p className="mt-1 text-[14px] text-ink-soft">
                    {formatNumber(participation.progressValue)}
                    {challenge && ` / ${formatNumber(challenge.targetValue)} ${getBaseUnit(challenge.unit)}`}
                  </p>
                </div>
                <StatusBadge status={participation.status} />
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-3 text-[15px] text-ink-soft">Aucune participation pour le moment.</p>
      )}
      <p className="mt-auto flex items-center gap-2 pt-4 text-[14px] text-ink-muted">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        Aucun classement entre salariés.
      </p>
    </article>
  )
}

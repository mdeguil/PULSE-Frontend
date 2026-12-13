import type { Challenge, Participation } from '../../../types/challenge.types'
import { formatNumber, getBaseUnit } from '../../../utils/helpers'

interface ChallengeProgressCardProps {
  participations: Participation[]
  challenges: Challenge[]
}

export default function ChallengeProgressCard({ participations, challenges }: ChallengeProgressCardProps) {
  return (
    <article className="flex flex-col bg-success px-[25px] pt-[26px] pb-[28px] text-white">
      <h2 className="text-[13px] font-semibold text-surface">Mes participations aux défis</h2>
      {participations.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-4">
          {participations.map((participation) => {
            const challenge = challenges.find((c) => c.challengeId === participation.challengeId)
            return (
              <li key={participation.participationId}>
                <p className="text-[16px] font-bold">{participation.challengeTitle}</p>
                <p className="mt-1 text-[22px] leading-tight font-bold tracking-tight text-surface">
                  {formatNumber(participation.progressValue)}
                  {challenge && ` / ${formatNumber(challenge.targetValue)} ${getBaseUnit(challenge.unit)}`}
                </p>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-3 text-[15px] text-surface">Aucun défi en cours pour le moment.</p>
      )}
      <p className="mt-auto flex items-center gap-2 pt-4 text-[14px] text-surface">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        Aucun classement entre salariés.
      </p>
    </article>
  )
}

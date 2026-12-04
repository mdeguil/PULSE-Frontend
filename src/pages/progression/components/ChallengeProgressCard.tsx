import type { Participation } from '../../../types/challenge.types'
import { formatNumber, getBaseUnit } from '../../../utils/helpers'

export default function ChallengeProgressCard({ participation }: { participation: Participation }) {
  return (
    <article className="flex flex-col bg-success px-[25px] pt-[26px] pb-[28px] text-white">
      <h2 className="text-[13px] font-semibold text-surface">Défis</h2>
      <p className="mt-3 text-[22px] font-bold tracking-tight">{participation.challenge.title}</p>
      <p className="mt-3 text-[30px] leading-tight font-bold tracking-tight text-surface">
        {formatNumber(participation.progressValue)} {getBaseUnit(participation.challenge.unit)} aujourd’hui
      </p>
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

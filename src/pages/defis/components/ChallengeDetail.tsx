import PeopleIllustration from '../../../components/ui/PeopleIllustration'
import StatusBadge from '../../../components/ui/StatusBadge'
import type { Challenge } from '../../../types/challenge.types'
import { formatPeriod } from '../../../utils/date'
import { formatTarget } from '../../../utils/format'
import ChallengeActions from './ChallengeActions'
import InfoTile from './InfoTile'

interface ChallengeDetailProps {
  challenge: Challenge
  isJoined: boolean
  onJoin: () => Promise<void>
  onLeave: () => Promise<void>
}

export default function ChallengeDetail({ challenge, isJoined, onJoin, onLeave }: ChallengeDetailProps) {
  const period = formatPeriod(challenge.startDate, challenge.endDate)

  return (
    <article className="bg-white shadow-card" aria-labelledby="challenge-detail-title">
      <div className="relative h-[142px] overflow-hidden bg-surface">
        <div className="absolute top-[17px] left-5">
          <StatusBadge status={challenge.status} onSurface />
        </div>
        <PeopleIllustration className="absolute right-0 bottom-0 h-[142px] w-[327px]" />
      </div>

      <div className="px-[29px] pt-[26px] pb-[30px]">
        <h2 id="challenge-detail-title" className="text-[26px] leading-tight font-bold tracking-tight text-ink">
          {challenge.title}
        </h2>

        <div className="mt-[22px] grid grid-cols-2 gap-3">
          <InfoTile
            label="Objectif"
            icon={
              <>
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="2" />
              </>
            }
          >
            {formatTarget(challenge)}
          </InfoTile>
          <InfoTile
            label="Période"
            iconClassName="text-brand"
            icon={
              <>
                <rect x="4" y="5.5" width="16" height="14" />
                <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
              </>
            }
          >
            {period.start} <span className="text-[12px] font-normal">→</span> {period.end}
          </InfoTile>
        </div>

        <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">{challenge.description}</p>

        <div className="mt-[22px]">
          <ChallengeActions status={challenge.status} isJoined={isJoined} onJoin={onJoin} onLeave={onLeave} />
        </div>

        <p className="mt-4 text-[12px] text-ink-muted">Sans classement : seul votre rythme compte.</p>
      </div>
    </article>
  )
}

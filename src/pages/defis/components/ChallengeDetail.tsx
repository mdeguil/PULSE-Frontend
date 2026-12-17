import DetailPanel from '../../../components/ui/DetailPanel'
import { CalendarIcon, TargetIcon } from '../../../components/ui/DetailIcons'
import InfoTile from '../../../components/ui/InfoTile'
import type { Challenge } from '../../../types/challenge.types'
import { formatPeriod } from '../../../utils/date'
import { formatTarget } from '../../../utils/format'
import ChallengeActions from './ChallengeActions'

interface ChallengeDetailProps {
  challenge: Challenge
  onJoin: () => Promise<void>
  onLeave: () => Promise<void>
}

export default function ChallengeDetail({ challenge, onJoin, onLeave }: ChallengeDetailProps) {
  const period = formatPeriod(challenge.startDate, challenge.endDate)

  return (
    <DetailPanel status={challenge.status} title={challenge.title}>
      <div className="mt-[22px] grid grid-cols-2 gap-3">
        <InfoTile label="Objectif" icon={<TargetIcon />}>
          {formatTarget(challenge)}
        </InfoTile>
        <InfoTile label="Période" iconClassName="text-brand" icon={<CalendarIcon />}>
          {period.start} <span className="text-[12px] font-normal">→</span> {period.end}
        </InfoTile>
      </div>

      <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">{challenge.description}</p>

      <div className="mt-[22px]">
        <ChallengeActions challenge={challenge} onJoin={onJoin} onLeave={onLeave} />
      </div>

      <p className="mt-4 text-[12px] text-ink-muted">Sans classement : seul votre rythme compte.</p>
    </DetailPanel>
  )
}

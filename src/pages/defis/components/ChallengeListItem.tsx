import CategoryIcon from '../../../components/ui/CategoryIcon'
import StatusBadge from '../../../components/ui/StatusBadge'
import type { Challenge } from '../../../types/challenge.types'
import { formatPeriod } from '../../../utils/date'
import { formatTarget } from '../../../utils/format'

interface ChallengeListItemProps {
  challenge: Challenge
  isSelected: boolean
  onSelect: () => void
}

export default function ChallengeListItem({ challenge, isSelected, onSelect }: ChallengeListItemProps) {
  const period = formatPeriod(challenge.startDate, challenge.endDate)

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      className={`selectable-card flex min-h-[77px] py-3 w-full cursor-pointer items-center gap-[15px] bg-white px-[18px] text-left shadow-card ${isSelected ? 'is-selected' : ''}`}
    >
      <CategoryIcon category={challenge.category} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[18px] leading-6 font-bold text-ink">{challenge.title}</span>
        <span className="block text-[13px] text-ink-muted">
          {challenge.category} · {formatTarget(challenge)} · {period.start} → {period.end}
        </span>
      </span>
      <StatusBadge status={challenge.status} />
    </button>
  )
}

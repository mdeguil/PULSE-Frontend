import CategoryIcon from '../../../components/ui/CategoryIcon'
import StatusBadge from '../../../components/ui/StatusBadge'
import type { Challenge } from '../../../types/challenge.types'

interface ChallengeListItemProps {
  challenge: Challenge
  isSelected: boolean
  onSelect: () => void
}

export default function ChallengeListItem({ challenge, isSelected, onSelect }: ChallengeListItemProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      className={`challenge-item flex h-[77px] w-full cursor-pointer items-center gap-[15px] bg-white px-[18px] text-left shadow-card ${isSelected ? 'is-selected' : ''}`}
    >
      <CategoryIcon category={challenge.category} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[18px] leading-6 font-bold text-ink">{challenge.title}</span>
        <span className="block text-[13px] text-ink-muted">{challenge.category}</span>
      </span>
      <StatusBadge status={challenge.status} />
    </button>
  )
}

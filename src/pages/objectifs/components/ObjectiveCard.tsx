import CategoryIcon from '../../../components/ui/CategoryIcon'
import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import ProgressBar from '../../../components/ui/ProgressBar'
import StatusBadge from '../../../components/ui/StatusBadge'
import type { Participation } from '../../../types/challenge.types'
import {
  formatProgressValue,
  getDisplayStatus,
  getProgressHint,
  getProgressRatio,
  isGoalReached,
} from '../../../utils/helpers'

interface ObjectiveCardProps {
  participation: Participation
  isSelected: boolean
  onSelect?: () => void
}

export default function ObjectiveCard({ participation, isSelected, onSelect }: ObjectiveCardProps) {
  const { challenge } = participation
  const isReached = isGoalReached(participation)
  const Container = onSelect ? 'button' : 'article'

  return (
    <Container
      {...(onSelect && { type: 'button', onClick: onSelect, 'aria-pressed': isSelected })}
      className={`objective-card flex w-full gap-[17px] bg-white px-[23px] pt-5 pb-[21px] text-left shadow-card ${onSelect ? 'cursor-pointer' : ''} ${isSelected ? 'is-selected' : ''}`}
    >
      <CategoryIcon category={challenge.category} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-[18px] leading-6 font-bold text-ink">{challenge.title}</h2>
          <StatusBadge status={getDisplayStatus(participation)} />
        </div>
        <div className="mt-2.5">
          <ProgressBar ratio={getProgressRatio(participation)} isComplete={isReached} label={`Progression : ${challenge.title}`} />
        </div>
        <div className="mt-3.5 flex items-center justify-between gap-4 text-[13px]">
          {isReached ? (
            <span className="flex items-center gap-2 text-ink">
              <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M1.5 6.5 4.5 9.5 10.5 2.5" />
              </svg>
              <HandwrittenNote className="text-[19px] text-ink">Objectif atteint, bravo !</HandwrittenNote>
            </span>
          ) : (
            <span className="text-ink-soft">{getProgressHint(participation)}</span>
          )}
          <span className="shrink-0 font-semibold text-ink-muted">{formatProgressValue(participation)}</span>
        </div>
      </div>
    </Container>
  )
}

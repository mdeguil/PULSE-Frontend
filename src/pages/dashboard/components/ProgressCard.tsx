import ArrowLink from '../../../components/ui/ArrowLink'
import { pluralize } from '../../../utils/dashboard'
import WeekTracker from './WeekTracker'

interface ProgressCardProps {
  streakDays: number
  activeDays: number
}

export default function ProgressCard({ streakDays, activeDays }: ProgressCardProps) {
  return (
    <article className="flex flex-col bg-success px-[27px] pt-[30px] pb-[27px] text-white shadow-card">
      <h2 className="text-[13px] font-semibold text-surface">Progression</h2>
      <p className="mt-1.5 text-[33px] leading-tight font-bold tracking-tight">
        {streakDays > 0 ? `${pluralize(streakDays, 'jour', 'jours')} de suivi` : 'Aucun suivi pour l’instant'}
      </p>
      <div className="mt-3.5">
        <WeekTracker activeDays={activeDays} />
      </div>
      <ArrowLink href="/progression" className="mt-auto pt-5 text-white">
        Voir ma progression
      </ArrowLink>
    </article>
  )
}

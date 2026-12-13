import { DAYS_PER_WEEK } from '../../../constants/options'
import { pluralize } from '../../../utils/format'

export default function WeekTracker({ activeDays }: { activeDays: number }) {
  return (
    <div>
      <div className="flex gap-2" aria-hidden="true">
        {Array.from({ length: DAYS_PER_WEEK }, (_, index) => (
          <span key={index} className={`size-[25px] ${index < activeDays ? 'bg-surface' : 'border border-white/40'}`} />
        ))}
      </div>
      <p className="mt-2.5 text-[12px] text-surface">
        {pluralize(activeDays, 'jour actif', 'jours actifs')} sur {DAYS_PER_WEEK} cette semaine
      </p>
    </div>
  )
}

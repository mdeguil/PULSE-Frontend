import { pluralize } from '../../../utils/dashboard'

const WEEK_LENGTH = 7

export default function WeekTracker({ activeDays }: { activeDays: number }) {
  return (
    <div>
      <div className="flex gap-2" aria-hidden="true">
        {Array.from({ length: WEEK_LENGTH }, (_, index) => (
          <span key={index} className={`size-[25px] ${index < activeDays ? 'bg-surface' : 'border border-white/40'}`} />
        ))}
      </div>
      <p className="mt-2.5 text-[12px] text-surface">
        {pluralize(activeDays, 'jour actif', 'jours actifs')} sur 7 cette semaine
      </p>
    </div>
  )
}

import { WEEK_DAY_LABELS } from '../../../constants/labels'
import type { DayStatus } from '../../../types/progress.types'

const DAY_STYLES: Record<DayStatus, string> = {
  DONE: 'bg-surface',
  MISSED: 'border border-white/15',
  TODAY: 'border-2 border-white',
  UPCOMING: 'border border-white/40',
}

const DAY_STATUS_LABELS: Record<DayStatus, string> = {
  DONE: 'suivi fait',
  MISSED: 'pas de suivi',
  TODAY: "aujourd'hui",
  UPCOMING: 'à venir',
}

export default function WeekTracker({ days }: { days: DayStatus[] }) {
  return (
    <ol className="flex gap-2" aria-label="Suivi de la semaine">
      {days.map((status, index) => (
        <li key={index} className="flex w-[25px] flex-col items-center gap-2.5">
          <span className={`size-[25px] ${DAY_STYLES[status]}`} aria-hidden="true" />
          <span className="text-[12px] text-surface">
            {WEEK_DAY_LABELS[index]}
            <span className="sr-only"> : {DAY_STATUS_LABELS[status]}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

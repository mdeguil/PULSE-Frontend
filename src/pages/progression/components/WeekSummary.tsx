import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import type { DayStatus } from '../../../types/progress.types'
import { pluralize } from '../../../utils/dashboard'

const WEEK_DAY_SHORT_LABELS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

const DAY_STATUS_LABELS: Record<DayStatus, string> = {
  DONE: 'actif',
  MISSED: 'pas d’activité',
  TODAY: 'aujourd’hui',
  UPCOMING: 'à venir',
}

interface WeekSummaryProps {
  firstName: string
  activeDays: number
  days: DayStatus[]
}

function DayBox({ status }: { status: DayStatus }) {
  if (status === 'TODAY') {
    return <span className="flex size-10 items-center justify-center text-[13px] font-bold text-brand">Auj.</span>
  }
  if (status === 'DONE') {
    return (
      <span className="flex size-10 items-center justify-center bg-brand text-white">
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 8.5 3 3 7-7" />
        </svg>
      </span>
    )
  }
  return <span className={`size-10 bg-white ${status === 'MISSED' ? 'border-2 border-dashed border-line' : 'border border-line'}`} />
}

export default function WeekSummary({ firstName, activeDays, days }: WeekSummaryProps) {
  return (
    <section className="flex flex-col gap-6 bg-surface px-[27px] py-[26px] md:flex-row md:items-center md:justify-between" aria-labelledby="week-title">
      <div>
        <div className="flex items-baseline gap-4">
          <h2 id="week-title" className="text-[22px] font-bold tracking-tight text-ink">
            Votre semaine
          </h2>
          {activeDays > 0 && <HandwrittenNote className="inline-block -rotate-3 text-[24px]">bien joué, {firstName} !</HandwrittenNote>}
        </div>
        <p className="mt-1.5 max-w-[300px] text-[14px] leading-relaxed text-ink-soft">
          {activeDays > 0
            ? `${pluralize(activeDays, 'jour actif', 'jours actifs')} sur 7. Chaque petit geste compte, continuez à votre rythme.`
            : 'Pas encore d’activité cette semaine. Un petit pas suffit pour commencer.'}
        </p>
      </div>

      <ol className="flex gap-2.5" aria-label="Activité de la semaine">
        {days.map((status, index) => (
          <li key={index} className="flex flex-col items-center gap-3">
            <DayBox status={status} />
            <span className="text-[13px] font-medium text-ink-soft">
              {WEEK_DAY_SHORT_LABELS[index]}
              <span className="sr-only"> : {DAY_STATUS_LABELS[status]}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

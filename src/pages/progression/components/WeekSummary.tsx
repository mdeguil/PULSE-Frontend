import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import { DAYS_PER_WEEK } from '../../../constants/options'
import { pluralize } from '../../../utils/format'

interface WeekSummaryProps {
  firstName: string
  activeDays: number
}

function DayBox({ isActive }: { isActive: boolean }) {
  if (isActive) {
    return (
      <span className="flex size-10 items-center justify-center bg-brand text-white">
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 8.5 3 3 7-7" />
        </svg>
      </span>
    )
  }
  return <span className="size-10 border-2 border-dashed border-line bg-white" />
}

export default function WeekSummary({ firstName, activeDays }: WeekSummaryProps) {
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
            ? `${pluralize(activeDays, 'jour actif', 'jours actifs')} sur ${DAYS_PER_WEEK}. Chaque petit geste compte, continuez à votre rythme.`
            : 'Pas encore d’activité cette semaine. Un petit pas suffit pour commencer.'}
        </p>
      </div>

      <div className="flex gap-2.5" aria-hidden="true">
        {Array.from({ length: DAYS_PER_WEEK }, (_, index) => (
          <DayBox key={index} isActive={index < activeDays} />
        ))}
      </div>
    </section>
  )
}

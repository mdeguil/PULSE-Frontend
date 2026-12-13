import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import StateMessage from '../../components/ui/StateMessage'
import { useAuth } from '../../hooks/useAuth'
import { useProgression } from '../../hooks/useProgression'
import { formatPeriod } from '../../utils/date'
import { getFirstName } from '../../utils/format'
import { getMetric } from '../../utils/progress'
import ChallengeProgressCard from './components/ChallengeProgressCard'
import MetricTile from './components/MetricTile'
import ObjectiveProgressCard from './components/ObjectiveProgressCard'
import WeekSummary from './components/WeekSummary'

export default function ProgressionPage() {
  const { user } = useAuth()
  const { data, isLoading, error, reload } = useProgression()

  const week = data ? getMetric(data.progress, 'WEEKLY_ACTIVE_DAYS') : null
  const weekPeriod = week?.periodStart && week.periodEnd ? formatPeriod(week.periodStart, week.periodEnd) : null
  const subtitle = weekPeriod ? `Semaine du ${weekPeriod.start} au ${weekPeriod.end}` : 'Votre suivi personnel'

  return (
    <>
      <PageHeader title="Ma" highlight="progression" subtitle={subtitle} />

      <div className="mt-[27px] flex flex-col gap-[17px]">
        {isLoading && <StateMessage>Chargement de votre progression…</StateMessage>}
        {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}

        {!isLoading && !error && data && (
          <>
            <WeekSummary firstName={user ? getFirstName(user.displayName) : ''} activeDays={week?.value ?? 0} />

            <section aria-label="Mes indicateurs" className="grid grid-cols-2 gap-[15px] md:grid-cols-3">
              {data.progress.metrics.map((metric) => (
                <MetricTile key={metric.metricType} metric={metric} />
              ))}
            </section>

            <div className="grid grid-cols-1 items-start gap-[17px] md:grid-cols-[517fr_460fr]">
              <ObjectiveProgressCard goals={data.progress.goals.filter((g) => g.status === 'ACTIVE')} />
              <ChallengeProgressCard
                participations={data.progress.participations.filter((p) => p.status === 'ACTIVE')}
                challenges={data.challenges}
              />
            </div>
          </>
        )}
      </div>
    </>
  )
}

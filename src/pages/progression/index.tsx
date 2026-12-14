import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import StateMessage from '../../components/ui/StateMessage'
import { METRIC_LABELS } from '../../constants/labels'
import { useAuth } from '../../hooks/useAuth'
import { useProgression } from '../../hooks/useProgression'
import { formatPeriod } from '../../utils/date'
import { getFirstName } from '../../utils/format'
import { countActive, getMetric } from '../../utils/progress'
import ChallengeProgressCard from './components/ChallengeProgressCard'
import MetricTile from './components/MetricTile'
import ObjectiveProgressCard from './components/ObjectiveProgressCard'
import WeekSummary from './components/WeekSummary'

export default function ProgressionPage() {
  const { user } = useAuth()
  const { data, isLoading, error, reload } = useProgression()

  const week = data ? getMetric(data.progress, 'WEEKLY_ACTIVE_DAYS') : null
  const periodMetric = data?.progress.metrics.find((m) => m.available && m.periodStart && m.periodEnd)
  const weekPeriod = periodMetric?.periodStart && periodMetric.periodEnd ? formatPeriod(periodMetric.periodStart, periodMetric.periodEnd) : null
  const subtitle = weekPeriod ? `Semaine du ${weekPeriod.start} au ${weekPeriod.end}` : 'Votre suivi personnel'
  const weeklyMetrics = data ? data.progress.metrics.filter((m) => m.metricType !== 'CHALLENGES_ACTIVE') : []

  return (
    <>
      <PageHeader title="Ma" highlight="progression" subtitle={subtitle} />

      <div className="mt-[27px] flex flex-col gap-[17px]">
        {isLoading && <StateMessage>Chargement de votre progression…</StateMessage>}
        {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}

        {!isLoading && !error && data && (
          <>
            <WeekSummary firstName={user ? getFirstName(user.displayName) : ''} activeDays={week?.value ?? 0} />

            <section aria-label="Mes indicateurs" className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 md:grid-cols-4">
              <MetricTile label="Objectifs actifs" value={countActive(data.progress.goals)} />
              <MetricTile label="Défis en cours" value={countActive(data.progress.participations)} />
              {weeklyMetrics.map((metric) => (
                <MetricTile
                  key={metric.metricType}
                  label={metric.label ?? METRIC_LABELS[metric.metricType]}
                  value={metric.available ? metric.value : null}
                  unit={metric.unit}
                />
              ))}
            </section>

            <div className="grid grid-cols-1 items-start gap-[17px] md:grid-cols-2">
              <ObjectiveProgressCard goals={data.progress.goals.filter((g) => g.status === 'ACTIVE')} />
              <ChallengeProgressCard participations={data.progress.participations} challenges={data.challenges} />
            </div>
          </>
        )}
      </div>
    </>
  )
}

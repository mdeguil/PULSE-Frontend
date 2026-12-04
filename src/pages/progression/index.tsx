import PageHeader from '../../components/ui/PageHeader'
import ChallengeProgressCard from './components/ChallengeProgressCard'
import MetricTile from './components/MetricTile'
import ObjectiveProgressCard from './components/ObjectiveProgressCard'
import WeekSummary from './components/WeekSummary'
import {
  ACTIVE_CHALLENGES,
  ACTIVE_OBJECTIVES,
  CURRENT_CHALLENGE,
  CURRENT_OBJECTIVE,
  FIRST_NAME,
  STREAK_DAYS,
  WEEK_ACTIVITY,
  WEEK_LABEL,
} from './data'

export default function ProgressionPage() {
  const activeDays = WEEK_ACTIVITY.filter((status) => status === 'DONE').length

  return (
    <>
      <PageHeader title="Ma" highlight="progression" subtitle={WEEK_LABEL} />

      <div className="mt-[27px] flex flex-col gap-[17px]">
        <WeekSummary firstName={FIRST_NAME} activeDays={activeDays} days={WEEK_ACTIVITY} />

        <div className="grid grid-cols-2 gap-[15px] md:grid-cols-4">
          <MetricTile label="Jours actifs" value={activeDays} unit="jours">
            <rect x="4" y="5.5" width="16" height="14" />
            <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
          </MetricTile>
          <MetricTile label="Série en cours" value={STREAK_DAYS} unit="jours">
            <g className="text-brand">
              <path d="M12 21a6 6 0 0 0 6-6c0-3.7-3.3-6-4.7-10.7-2 2-2.7 4.3-2.4 6.7-1.3-.5-2-1.2-2.3-2.5C7 10.2 6 12.6 6 15a6 6 0 0 0 6 6Z" />
            </g>
          </MetricTile>
          <MetricTile label="Objectifs actifs" value={ACTIVE_OBJECTIVES}>
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="2" />
          </MetricTile>
          <MetricTile label="Défis actifs" value={ACTIVE_CHALLENGES}>
            <g className="text-brand">
              <path d="M6 21V4M6 4h11l-2 4 2 4H6" />
            </g>
          </MetricTile>
        </div>

        <div className="grid grid-cols-1 gap-[17px] md:grid-cols-[517fr_460fr]">
          <ObjectiveProgressCard objective={CURRENT_OBJECTIVE} />
          <ChallengeProgressCard participation={CURRENT_CHALLENGE} />
        </div>
      </div>
    </>
  )
}

import Button from '../../components/ui/Button'
import StateMessage from '../../components/ui/StateMessage'
import { useAuth } from '../../hooks/useAuth'
import { useDashboard } from '../../hooks/useDashboard'
import { countActive, getMetricValue } from '../../utils/progress'
import { getFirstName, pluralize } from '../../utils/format'
import PreferencesStrip from './components/PreferencesStrip'
import ProgressCard from './components/ProgressCard'
import StatCard from './components/StatCard'
import WelcomeBanner from './components/WelcomeBanner'
import './dashboard.css'

export default function DashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, error, reload } = useDashboard()

  const streakDays = data ? getMetricValue(data.progress, 'STREAK_DAYS') : null
  const activeDays = data ? (getMetricValue(data.progress, 'WEEKLY_ACTIVE_DAYS') ?? 0) : 0
  const activeObjectives = data ? countActive(data.progress.goals) : 0
  const activeChallenges = data ? countActive(data.progress.participations) : 0

  return (
    <div className="-mt-5 flex flex-col gap-[18px]">
      <WelcomeBanner firstName={user ? getFirstName(user.displayName) : ''} streakDays={streakDays} />

      {isLoading && <StateMessage>Chargement de votre espace…</StateMessage>}
      {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}

      {!isLoading && !error && data && (
        <>
          <div className="mt-0.5 grid grid-cols-1 gap-[17px] md:grid-cols-[460fr_247fr_247fr]">
            <ProgressCard streakDays={streakDays ?? 0} activeDays={activeDays} />
            <StatCard
              label="Objectifs"
              value={activeObjectives > 0 ? pluralize(activeObjectives, 'actif', 'actifs') : 'Aucun objectif actif'}
              linkLabel="Voir mes objectifs"
              href="/objectifs"
              icon={
                <>
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="2" />
                </>
              }
            />
            <StatCard
              variant="beige"
              label="Défis"
              value={
                activeChallenges > 0
                  ? `${pluralize(activeChallenges, 'participation active', 'participations actives')}`
                  : 'Aucun défi en cours'
              }
              note={activeChallenges > 0 ? 'en cours !' : undefined}
              linkLabel="Découvrir les défis"
              href="/defis"
              icon={<path d="M6 21V4M6 4h11l-2 4 2 4H6" />}
            />
          </div>
          {data.preference && <PreferencesStrip preference={data.preference} />}
        </>
      )}
    </div>
  )
}

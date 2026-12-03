import Button from '../../components/ui/Button'
import StateMessage from '../../components/ui/StateMessage'
import { useCurrentUser } from '../../hooks/useCurrentUser'
import { useDashboard } from '../../hooks/useDashboard'
import { countActiveObjectives, getFirstName, getMetricValue, pluralize } from '../../utils/dashboard'
import PreferencesStrip from './components/PreferencesStrip'
import ProgressCard from './components/ProgressCard'
import StatCard from './components/StatCard'
import WelcomeBanner from './components/WelcomeBanner'
import './dashboard.css'

export default function DashboardPage() {
  const user = useCurrentUser()
  const { data, isLoading, error, reload } = useDashboard()

  const streakDays = data ? getMetricValue(data.progress, 'STREAK_DAYS') : null
  const activeChallenges = data ? getMetricValue(data.progress, 'CHALLENGES_ACTIVE') : 0
  const activeObjectives = data ? countActiveObjectives(data.participations) : 0

  return (
    <div className="-mt-5 flex flex-col gap-[18px]">
      <WelcomeBanner firstName={user ? getFirstName(user.displayName) : ''} streakDays={streakDays} />

      {isLoading && <StateMessage>Chargement de votre espace…</StateMessage>}
      {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}

      {data && (
        <>
          <div className="mt-0.5 grid grid-cols-1 gap-[17px] md:grid-cols-[460fr_247fr_247fr]">
            <ProgressCard streakDays={streakDays ?? 0} weekActivity={data.progress.weekActivity} />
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
          <PreferencesStrip preference={data.preference} />
        </>
      )}
    </div>
  )
}

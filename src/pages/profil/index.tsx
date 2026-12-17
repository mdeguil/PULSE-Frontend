import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import StateMessage from '../../components/ui/StateMessage'
import { useAuth } from '../../hooks/useAuth'
import { usePreference } from '../../hooks/usePreference'
import PreferenceForm from './components/PreferenceForm'
import ProfileSummary from './components/ProfileSummary'

export default function ProfilPage() {
  const { user } = useAuth()
  const { preference, isLoading, error, reload, save } = usePreference()

  return (
    <>
      <PageHeader title="Mes" highlight="préférences" subtitle="Ces paramètres personnalisent votre expérience PULSE." />

      <div className="mt-[27px]">
        {isLoading && <StateMessage>Chargement de vos préférences…</StateMessage>}
        {!isLoading && error && <StateMessage action={<Button onClick={reload}>Réessayer</Button>}>{error}</StateMessage>}

        {!isLoading && !error && (
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[410fr_554fr]">
            <ProfileSummary displayName={user?.displayName ?? ''} preference={preference} />
            <PreferenceForm preference={preference} onSave={save} />
          </div>
        )}
      </div>
    </>
  )
}

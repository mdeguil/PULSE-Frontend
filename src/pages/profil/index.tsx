import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import type { Preference } from '../../types/preference.types'
import PreferenceForm from './components/PreferenceForm'
import ProfileSummary from './components/ProfileSummary'
import { DISPLAY_NAME, PREFERENCE } from './data'

export default function ProfilPage() {
  const [preference, setPreference] = useState<Preference>(PREFERENCE)

  return (
    <>
      <PageHeader title="Mes" highlight="préférences" subtitle="Ces paramètres personnalisent votre expérience PULSE." />

      <div className="mt-[27px] grid grid-cols-1 items-start gap-6 md:grid-cols-[410fr_554fr]">
        <ProfileSummary displayName={DISPLAY_NAME} preference={preference} />
        <PreferenceForm preference={preference} onSave={setPreference} />
      </div>
    </>
  )
}

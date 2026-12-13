import { useState, type FormEvent } from 'react'
import Button from '../../../components/ui/Button'
import FormField from '../../../components/ui/FormField'
import SelectInput from '../../../components/ui/SelectInput'
import { CATEGORIES } from '../../../constants/challenges'
import type { Category } from '../../../types/challenge.types'
import type { Preference, PreferredTime, ReminderFrequency } from '../../../types/preference.types'
import { getErrorMessage } from '../../../utils/errorMessages'
import Toggle from './Toggle'

const REMINDER_FREQUENCIES: ReminderFrequency[] = ['QUOTIDIEN', 'HEBDOMADAIRE', 'AUCUN']

const PREFERRED_TIMES: PreferredTime[] = ['MATIN', 'MIDI', 'SOIR']

const EMPTY_PREFERENCE: Preference = {
  priorityTheme: CATEGORIES[0],
  notifications: true,
  reminderFrequency: REMINDER_FREQUENCIES[0],
  preferredTime: PREFERRED_TIMES[0],
  challengeParticipation: true,
}

interface PreferenceFormProps {
  preference: Preference | null
  onSave: (preference: Preference) => Promise<void>
}

export default function PreferenceForm({ preference, onSave }: PreferenceFormProps) {
  const [form, setForm] = useState<Preference>(preference ?? EMPTY_PREFERENCE)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const update = <K extends keyof Preference>(field: K, value: Preference[K]) => {
    setForm((current) => ({ ...current, [field]: value }))
    setFeedback(null)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await onSave(form)
      setFeedback({ type: 'success', text: 'Modifications prises en compte.' })
    } catch (error) {
      setFeedback({ type: 'error', text: getErrorMessage(error) })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form className="flex flex-col gap-[25px] bg-white p-[29px] shadow-card" onSubmit={handleSubmit} noValidate>
      <FormField label="Thème prioritaire" htmlFor="preference-theme">
        <SelectInput
          id="preference-theme"
          options={CATEGORIES}
          value={form.priorityTheme}
          onChange={(event) => update('priorityTheme', event.target.value as Category)}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Fréquence de rappel" htmlFor="preference-frequency">
          <SelectInput
            id="preference-frequency"
            options={REMINDER_FREQUENCIES}
            value={form.reminderFrequency}
            onChange={(event) => update('reminderFrequency', event.target.value as ReminderFrequency)}
          />
        </FormField>
        <FormField label="Moment préféré" htmlFor="preference-time">
          <SelectInput
            id="preference-time"
            options={PREFERRED_TIMES}
            value={form.preferredTime}
            disabled={form.reminderFrequency === 'AUCUN'}
            onChange={(event) => update('preferredTime', event.target.value as PreferredTime)}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Toggle id="preference-notifications" label="Notifications" checked={form.notifications} onChange={(value) => update('notifications', value)} />
        <Toggle
          id="preference-challenges"
          label="Participer aux défis"
          checked={form.challengeParticipation}
          onChange={(value) => update('challengeParticipation', value)}
        />
      </div>

      {feedback && (
        <p
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`-mb-2 text-[13px] font-medium ${feedback.type === 'error' ? 'text-brand' : 'text-success'}`}
        >
          {feedback.text}
        </p>
      )}

      <Button type="submit" fullWidth disabled={isSaving}>
        {isSaving ? 'Enregistrement…' : 'Enregistrer les modifications'}
      </Button>
    </form>
  )
}

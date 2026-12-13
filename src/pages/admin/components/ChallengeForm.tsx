import { useState } from 'react'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'
import SelectInput from '../../../components/ui/SelectInput'
import { CHALLENGE_STATUSES } from '../../../constants/options'
import { CATEGORIES, UNITS } from '../../../constants/options'
import type { ChallengeInput } from '../../../types/admin.types'
import type { Category, ChallengeStatus } from '../../../types/challenge.types'
import { validateChallenge } from '../../../utils/validation'
import AdminFormPanel from './AdminFormPanel'

const EMPTY_CHALLENGE: ChallengeInput = {
  title: '',
  category: 'ACTIVITE',
  description: '',
  startDate: '',
  endDate: '',
  targetValue: 0,
  unit: UNITS[0],
  status: 'UPCOMING',
}

interface ChallengeFormProps {
  initial?: ChallengeInput
  onSave: (input: ChallengeInput) => Promise<void>
}

export default function ChallengeForm({ initial, onSave }: ChallengeFormProps) {
  const [values, setValues] = useState<ChallengeInput>(initial ?? EMPTY_CHALLENGE)
  const [target, setTarget] = useState(initial ? String(initial.targetValue) : '')
  const isClosed = initial?.status === 'CLOSED'

  const update = <K extends keyof ChallengeInput>(key: K, value: ChallengeInput[K]) =>
    setValues((current) => ({ ...current, [key]: value }))

  const input = { ...values, title: values.title.trim(), description: values.description.trim(), targetValue: Number(target) }
  const units = UNITS.includes(values.unit) ? UNITS : [...UNITS, values.unit]

  return (
    <AdminFormPanel
      title={isClosed ? 'Consulter un défi' : initial ? 'Modifier un défi' : 'Créer un défi'}
      backTo="/admin/defis"
      readOnlyMessage={isClosed ? 'Ce défi est terminé : il reste consultable mais ne peut plus être modifié.' : undefined}
      validate={() => validateChallenge(input)}
      onSubmit={() => onSave(input)}
    >
      <div className="md:col-span-2">
        <FormField label="Titre" htmlFor="challenge-title">
          <input id="challenge-title" className={fieldControlClass} value={values.title} onChange={(e) => update('title', e.target.value)} />
        </FormField>
      </div>
      <FormField label="Catégorie" htmlFor="challenge-category">
        <SelectInput id="challenge-category" options={CATEGORIES} value={values.category} onChange={(e) => update('category', e.target.value as Category)} />
      </FormField>
      <FormField label="Statut" htmlFor="challenge-status">
        <SelectInput id="challenge-status" options={CHALLENGE_STATUSES} value={values.status} onChange={(e) => update('status', e.target.value as ChallengeStatus)} />
      </FormField>
      <div className="md:col-span-2">
        <FormField label="Description" htmlFor="challenge-description">
          <textarea
            id="challenge-description"
            rows={3}
            maxLength={1000}
            className={`${fieldControlClass} h-auto py-2.5`}
            value={values.description}
            onChange={(e) => update('description', e.target.value)}
          />
        </FormField>
      </div>
      <FormField label="Date de début" htmlFor="challenge-start">
        <input id="challenge-start" type="date" className={fieldControlClass} value={values.startDate} onChange={(e) => update('startDate', e.target.value)} />
      </FormField>
      <FormField label="Date de fin" htmlFor="challenge-end">
        <input id="challenge-end" type="date" className={fieldControlClass} value={values.endDate} onChange={(e) => update('endDate', e.target.value)} />
      </FormField>
      <FormField label="Valeur cible" htmlFor="challenge-target">
        <input
          id="challenge-target"
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          className={fieldControlClass}
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />
      </FormField>
      <FormField label="Unité" htmlFor="challenge-unit">
        <SelectInput id="challenge-unit" options={units} value={values.unit} onChange={(e) => update('unit', e.target.value)} />
      </FormField>
    </AdminFormPanel>
  )
}

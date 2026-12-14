import { useState, type FormEvent } from 'react'
import Button from '../../../components/ui/Button'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'
import SelectInput from '../../../components/ui/SelectInput'
import { CATEGORIES, UNITS } from '../../../constants/options'
import type { Category } from '../../../types/challenge.types'
import type { Goal, GoalInput } from '../../../types/goal.types'
import { getErrorMessage } from '../../../utils/errorMessages'
import { fieldErrorId } from '../../../utils/form'

interface ObjectiveFormProps {
  goal: Goal | null
  onSave: (input: GoalInput) => Promise<unknown>
  onCancel: () => void
}

export default function ObjectiveForm({ goal, onSave, onCancel }: ObjectiveFormProps) {
  const [label, setLabel] = useState(goal?.label ?? '')
  const [category, setCategory] = useState<Category>(goal?.category ?? 'ACTIVITE')
  const [targetValue, setTargetValue] = useState(goal ? String(goal.targetValue) : '')
  const [unit, setUnit] = useState(goal?.unit ?? UNITS[0])
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{ label?: string; target?: string }>({})

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const target = Number(targetValue)

    const errors = {
      label: label.trim() ? undefined : 'Renseignez un libellé.',
      target: targetValue.trim() !== '' && target > 0 ? undefined : 'Saisissez une valeur cible supérieure à 0.',
    }
    setFieldErrors(errors)
    setFeedback(null)
    if (errors.label || errors.target) {
      return
    }

    setIsSaving(true)
    try {
      await onSave({ label: label.trim(), category, targetValue: target, unit })
      setFeedback({ type: 'success', text: 'Objectif enregistré.' })
    } catch (error) {
      setFeedback({ type: 'error', text: getErrorMessage(error) })
    } finally {
      setIsSaving(false)
    }
  }

  const unitOptions = UNITS.includes(unit) ? UNITS : [...UNITS, unit]

  return (
    <section className="bg-surface px-[29px] pt-[29px] pb-[29px]" aria-labelledby="objective-form-title">
      <h2 id="objective-form-title" className="text-[22px] font-bold tracking-tight text-ink">
        {goal ? 'Modifier l’objectif' : 'Nouvel objectif'}
      </h2>
      <p className="mt-1.5 text-[13px] leading-[17px] text-ink-soft">
        Choisissez un objectif réaliste : vous pourrez l’ajuster à tout moment.
      </p>

      <form className="mt-[25px] flex flex-col gap-[25px]" onSubmit={handleSubmit} noValidate>
        <FormField label="Libellé" htmlFor="objective-title" error={fieldErrors.label}>
          <input
            autoFocus
            id="objective-title"
            aria-invalid={Boolean(fieldErrors.label)}
            aria-describedby={fieldErrors.label ? fieldErrorId('objective-title') : undefined}
            className={fieldControlClass}
            placeholder="Faire 30 minutes d’activité"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
        </FormField>

        <FormField label="Catégorie" htmlFor="objective-category">
          <SelectInput
            id="objective-category"
            options={CATEGORIES}
            value={category}
            onChange={(event) => setCategory(event.target.value as Category)}
          />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Valeur cible" htmlFor="objective-target" error={fieldErrors.target}>
            <input
              id="objective-target"
              aria-invalid={Boolean(fieldErrors.target)}
              aria-describedby={fieldErrors.target ? fieldErrorId('objective-target') : undefined}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              className={fieldControlClass}
              placeholder="30"
              value={targetValue}
              onChange={(event) => setTargetValue(event.target.value)}
            />
          </FormField>
          <FormField label="Unité" htmlFor="objective-unit">
            <SelectInput
              id="objective-unit"
              options={unitOptions}
              value={unit}
              onChange={(event) => setUnit(event.target.value)}
            />
          </FormField>
        </div>

        {feedback && (
          <p role={feedback.type === 'error' ? 'alert' : 'status'} className={`-mb-2 text-[13px] font-medium ${feedback.type === 'error' ? 'text-brand' : 'text-success'}`}>
            {feedback.text}
          </p>
        )}

        <div className="flex items-center gap-5">
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Enregistrement…' : 'Enregistrer'}
          </Button>
          <button type="button" onClick={onCancel} className="cursor-pointer text-[15px] font-bold text-brand">
            Annuler
          </button>
        </div>
      </form>
    </section>
  )
}

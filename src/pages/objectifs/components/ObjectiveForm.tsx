import { useState, type FormEvent, type Ref } from 'react'
import Button from '../../../components/ui/Button'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'
import SelectInput from '../../../components/ui/SelectInput'
import { CATEGORIES, UNITS } from '../../../constants/challenges'
import type { Category, ObjectiveDraft, Participation } from '../../../types/challenge.types'
import { getErrorMessage } from '../../../utils/errorMessages'

interface ObjectiveFormProps {
  participation: Participation | null
  labelRef: Ref<HTMLInputElement>
  onSave: (draft: ObjectiveDraft) => Promise<unknown>
}

export default function ObjectiveForm({ participation, labelRef, onSave }: ObjectiveFormProps) {
  const challenge = participation?.challenge
  const [title, setTitle] = useState(challenge?.title ?? '')
  const [category, setCategory] = useState<Category>(challenge?.category ?? 'ACTIVITE')
  const [targetValue, setTargetValue] = useState(challenge ? String(challenge.targetValue) : '')
  const [unit, setUnit] = useState(challenge?.unit ?? UNITS[0])
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const target = Number(targetValue)

    if (!title.trim() || !(target > 0)) {
      setFeedback({ type: 'error', text: 'Renseignez un libellé et une valeur cible supérieure à 0.' })
      return
    }

    setIsSaving(true)
    try {
      await onSave({ title: title.trim(), category, targetValue: target, unit })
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
        Créer / modifier un objectif
      </h2>
      <p className="mt-1.5 text-[13px] leading-[17px] text-ink-soft">
        Choisissez un objectif réaliste : vous pourrez l’ajuster à tout moment.
      </p>

      <form className="mt-[25px] flex flex-col gap-[25px]" onSubmit={handleSubmit} noValidate>
        <FormField label="Libellé" htmlFor="objective-title">
          <input
            ref={labelRef}
            id="objective-title"
            className={fieldControlClass}
            placeholder="Faire 30 minutes d’activité"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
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
          <FormField label="Valeur cible" htmlFor="objective-target">
            <input
              id="objective-target"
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

        <Button type="submit" fullWidth disabled={isSaving}>
          {isSaving ? 'Enregistrement…' : 'Enregistrer'}
        </Button>
      </form>
    </section>
  )
}

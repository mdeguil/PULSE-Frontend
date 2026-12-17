import { useState, type FormEvent } from 'react'
import Button from '../../../components/ui/Button'
import ConfirmButton from '../../../components/ui/ConfirmButton'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'
import type { Goal } from '../../../types/goal.types'
import { getErrorMessage } from '../../../utils/errorMessages'
import { fieldErrorId } from '../../../utils/form'

interface GoalActionsProps {
  goal: Goal
  onUpdateProgress: (currentValue: number) => Promise<unknown>
  onSuspend: () => Promise<unknown>
  onClose: () => Promise<unknown>
}

type Feedback = { type: 'success' | 'error'; text: string }

export default function GoalActions({ goal, onUpdateProgress, onSuspend, onClose }: GoalActionsProps) {
  const [progress, setProgress] = useState(String(goal.currentValue))
  const [progressError, setProgressError] = useState<string>()
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [isPending, setIsPending] = useState(false)
  const isActive = goal.status === 'ACTIVE'

  const run = async (action: () => Promise<unknown>, successText: string) => {
    setIsPending(true)
    try {
      await action()
      setFeedback({ type: 'success', text: successText })
    } catch (error) {
      setFeedback({ type: 'error', text: getErrorMessage(error) })
    } finally {
      setIsPending(false)
    }
  }

  const handleProgress = (event: FormEvent) => {
    event.preventDefault()
    const value = Number(progress)
    const isValid = progress.trim() !== '' && value >= 0
    setProgressError(isValid ? undefined : 'La progression doit être un nombre positif ou nul.')
    setFeedback(null)
    if (isValid) {
      run(() => onUpdateProgress(value), 'Progression mise à jour.')
    }
  }

  return (
    <section aria-label="Suivi de l’objectif">

      {isActive ? (
        <form className="flex items-start gap-3" onSubmit={handleProgress} noValidate>
          <div className="flex-1">
            <FormField label="Nouvelle progression" htmlFor="goal-progress" error={progressError}>
              <input
                id="goal-progress"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                aria-invalid={Boolean(progressError)}
                aria-describedby={progressError ? fieldErrorId('goal-progress') : undefined}
                className={fieldControlClass}
                value={progress}
                onChange={(event) => setProgress(event.target.value)}
              />
            </FormField>
          </div>
          <Button type="submit" disabled={isPending} className="mt-[29px]">
            Mettre à jour
          </Button>
        </form>
      ) : (
        <p className="text-[13px] text-ink-soft">Objectif suspendu : il ne peut plus être modifié, mais vous pouvez le clôturer.</p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        {isActive && (
          <ConfirmButton
            label="Suspendre"
            question="Suspendre cet objectif ?"
            confirmLabel="Oui, suspendre"
            disabled={isPending}
            onConfirm={() => run(onSuspend, 'Objectif suspendu.')}
          />
        )}
        <ConfirmButton
          label="Clôturer"
          question="Clôturer définitivement cet objectif ?"
          confirmLabel="Oui, clôturer"
          disabled={isPending}
          onConfirm={() => run(onClose, 'Objectif clôturé.')}
        />
      </div>

      {feedback && (
        <p
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`mt-4 text-[13px] font-medium ${feedback.type === 'error' ? 'text-brand' : 'text-success'}`}
        >
          {feedback.text}
        </p>
      )}
    </section>
  )
}

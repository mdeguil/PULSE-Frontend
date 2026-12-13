import { useState, type FormEvent } from 'react'
import Button from '../../../components/ui/Button'
import FormField, { fieldControlClass } from '../../../components/ui/FormField'
import type { Goal } from '../../../types/goal.types'
import { getErrorMessage } from '../../../utils/errorMessages'
import { formatProgressValue } from '../../../utils/helpers'

interface GoalActionsProps {
  goal: Goal
  onUpdateProgress: (currentValue: number) => Promise<unknown>
  onSuspend: () => Promise<unknown>
  onClose: () => Promise<unknown>
}

type Feedback = { type: 'success' | 'error'; text: string }

export default function GoalActions({ goal, onUpdateProgress, onSuspend, onClose }: GoalActionsProps) {
  const [progress, setProgress] = useState(String(goal.currentValue))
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
    if (progress.trim() === '' || !(value >= 0)) {
      setFeedback({ type: 'error', text: 'La progression doit être un nombre positif ou nul.' })
      return
    }
    run(() => onUpdateProgress(value), 'Progression mise à jour.')
  }

  return (
    <section className="bg-white px-[29px] py-[25px] shadow-card" aria-labelledby="goal-actions-title">
      <h2 id="goal-actions-title" className="text-[18px] font-bold text-ink">
        Suivi de l’objectif
      </h2>
      <p className="mt-1 text-[13px] text-ink-soft">Progression actuelle : {formatProgressValue(goal)}</p>

      {isActive ? (
        <form className="mt-5 flex items-end gap-3" onSubmit={handleProgress} noValidate>
          <div className="flex-1">
            <FormField label="Nouvelle progression" htmlFor="goal-progress">
              <input
                id="goal-progress"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                className={fieldControlClass}
                value={progress}
                onChange={(event) => setProgress(event.target.value)}
              />
            </FormField>
          </div>
          <Button type="submit" disabled={isPending}>
            Mettre à jour
          </Button>
        </form>
      ) : (
        <p className="mt-4 text-[13px] text-ink-soft">Objectif suspendu : il ne peut plus être modifié, mais vous pouvez le clôturer.</p>
      )}

      <div className="mt-5 flex gap-3">
        {isActive && (
          <Button variant="secondary" disabled={isPending} onClick={() => run(onSuspend, 'Objectif suspendu.')}>
            Suspendre
          </Button>
        )}
        <Button variant="secondary" disabled={isPending} onClick={() => run(onClose, 'Objectif clôturé.')}>
          Clôturer
        </Button>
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

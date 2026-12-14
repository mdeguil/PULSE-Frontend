import { useState } from 'react'
import Button from '../../../components/ui/Button'
import DetailPanel from '../../../components/ui/DetailPanel'
import { CalendarIcon, TargetIcon } from '../../../components/ui/DetailIcons'
import InfoTile from '../../../components/ui/InfoTile'
import ProgressBar from '../../../components/ui/ProgressBar'
import { CATEGORY_LABELS } from '../../../constants/labels'
import type { Goal, GoalInput } from '../../../types/goal.types'
import { formatPeriod } from '../../../utils/date'
import { formatTarget } from '../../../utils/format'
import { formatProgressValue, getProgressRatio, isGoalReached } from '../../../utils/goal'
import GoalActions from './GoalActions'
import ObjectiveForm from './ObjectiveForm'

interface GoalDetailProps {
  goal: Goal
  notice?: string
  onSave: (input: GoalInput) => Promise<unknown>
  onUpdateProgress: (currentValue: number) => Promise<unknown>
  onSuspend: () => Promise<unknown>
  onClose: () => Promise<unknown>
}

function formatGoalPeriod({ startDate, endDate }: Goal): string {
  if (!startDate || !endDate) {
    return 'Sans échéance'
  }
  const period = formatPeriod(startDate, endDate)
  return `${period.start} → ${period.end}`
}

export default function GoalDetail({ goal, notice, onSave, onUpdateProgress, onSuspend, onClose }: GoalDetailProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [savedMessage, setSavedMessage] = useState<string | null>(notice ?? null)
  const ratio = getProgressRatio(goal)

  const save = async (input: GoalInput) => {
    await onSave(input)
    setIsEditing(false)
    setSavedMessage('Objectif modifié.')
  }

  return (
    <DetailPanel status={goal.status} title={goal.label}>
      <div className="mt-[22px] grid grid-cols-2 gap-3">
        <InfoTile label="Objectif" icon={<TargetIcon />}>
          {formatTarget(goal)}
        </InfoTile>
        <InfoTile label="Période" iconClassName="text-brand" icon={<CalendarIcon />}>
          {formatGoalPeriod(goal)}
        </InfoTile>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-4">
          <ProgressBar ratio={ratio} isComplete={isGoalReached(goal)} label={`Progression : ${goal.label}`} />
          <span className="shrink-0 text-[18px] font-bold text-ink">{Math.round(ratio * 100)} %</span>
        </div>
        <p className="mt-2 text-[14px] text-ink-soft">
          {formatProgressValue(goal)} · {CATEGORY_LABELS[goal.category]}
        </p>
      </div>

      {savedMessage && (
        <p role="status" className="mt-4 text-[13px] font-medium text-success">
          {savedMessage}
        </p>
      )}

      <div className="mt-6">
        {goal.status === 'CLOSED' && (
          <p className="text-[13px] text-ink-soft">Objectif clôturé : il reste consultable mais ne peut plus être modifié.</p>
        )}
        {isEditing && <ObjectiveForm goal={goal} onSave={save} onCancel={() => setIsEditing(false)} />}
        {!isEditing && goal.status === 'ACTIVE' && (
          <Button variant="secondary" className="mb-6" onClick={() => setIsEditing(true)}>
            Modifier l’objectif
          </Button>
        )}
        {!isEditing && goal.status !== 'CLOSED' && (
          <GoalActions goal={goal} onUpdateProgress={onUpdateProgress} onSuspend={onSuspend} onClose={onClose} />
        )}
      </div>
    </DetailPanel>
  )
}

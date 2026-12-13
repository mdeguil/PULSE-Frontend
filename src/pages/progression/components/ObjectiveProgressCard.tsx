import ArrowLink from '../../../components/ui/ArrowLink'
import ProgressBar from '../../../components/ui/ProgressBar'
import type { Goal } from '../../../types/goal.types'
import { formatProgressValue, getProgressRatio } from '../../../utils/helpers'

export default function ObjectiveProgressCard({ goals }: { goals: Goal[] }) {
  return (
    <article className="flex flex-col bg-white px-[25px] pt-[26px] pb-[28px] shadow-card">
      <h2 className="text-[13px] font-semibold text-ink-muted">Objectifs actifs</h2>
      {goals.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-4">
          {goals.map((goal) => {
            const ratio = getProgressRatio(goal)
            return (
              <li key={goal.goalId}>
                <p className="text-[16px] font-bold text-ink">{goal.label}</p>
                <div className="mt-2 flex items-center gap-4">
                  <ProgressBar ratio={ratio} isComplete={ratio >= 1} label={`Progression : ${goal.label}`} />
                  <span className="shrink-0 text-[15px] font-bold text-ink">{Math.round(ratio * 100)} %</span>
                </div>
                <p className="mt-1 text-[13px] text-ink-soft">{formatProgressValue(goal)}</p>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-3 text-[15px] text-ink-soft">Aucun objectif actif pour le moment.</p>
      )}
      <ArrowLink href="/objectifs" className="mt-auto pt-5 text-brand">
        Gérer mes objectifs
      </ArrowLink>
    </article>
  )
}

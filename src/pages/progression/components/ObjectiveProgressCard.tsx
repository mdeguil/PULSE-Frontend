import ProgressBar from '../../../components/ui/ProgressBar'
import type { Participation } from '../../../types/challenge.types'
import { formatTarget } from '../../../utils/challenge'
import { getProgressRatio } from '../../../utils/helpers'

function getEncouragement(ratio: number): string {
  if (ratio >= 1) return 'Objectif atteint, bravo !'
  if (ratio >= 0.75) return 'Vous y êtes presque, encore un petit effort.'
  return 'Chaque jour compte, continuez à votre rythme.'
}

export default function ObjectiveProgressCard({ objective }: { objective: Participation }) {
  const ratio = getProgressRatio(objective)

  return (
    <article className="flex flex-col bg-white px-[25px] pt-[26px] pb-[28px] shadow-card">
      <h2 className="text-[13px] font-semibold text-ink-muted">Objectifs</h2>
      <p className="mt-3 text-[22px] font-bold tracking-tight text-ink">{formatTarget(objective.challenge)}</p>
      <div className="mt-5 flex items-center gap-6">
        <ProgressBar ratio={ratio} isComplete={ratio >= 1} label={`Progression : ${objective.challenge.title}`} />
        <span className="shrink-0 text-[20px] font-bold text-ink">{Math.round(ratio * 100)} %</span>
      </div>
      <p className="mt-4 text-[14px] text-ink-soft">{getEncouragement(ratio)}</p>
    </article>
  )
}

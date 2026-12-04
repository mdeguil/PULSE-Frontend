import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../../../components/ui/Button'
import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import type { ChallengeStatus } from '../../../types/challenge.types'
import { getErrorMessage } from '../../../utils/errorMessages'

const UNAVAILABLE_MESSAGES: Partial<Record<ChallengeStatus, string>> = {
  UPCOMING: 'Ce défi n’a pas encore commencé : vous pourrez le rejoindre dès son ouverture.',
  CLOSED: 'Ce défi est terminé et ne peut plus être rejoint.',
}

interface ChallengeActionsProps {
  status: ChallengeStatus
  isJoined: boolean
  onJoin: () => Promise<void>
  onLeave: () => Promise<void>
}

type Feedback = { type: 'success' | 'error'; text: string }

export default function ChallengeActions({ status, isJoined, onJoin, onLeave }: ChallengeActionsProps) {
  const [isPending, setIsPending] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const canJoin = status === 'OPEN'

  const run = async (action: () => Promise<void>, successText: string) => {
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

  return (
    <div>
      <div className="flex items-center gap-3">
        {isJoined ? (
          <Button variant="secondary" disabled={isPending} onClick={() => run(onLeave, 'Vous avez quitté ce défi.')}>
            Quitter le défi
          </Button>
        ) : (
          <Button
            disabled={!canJoin || isPending}
            onClick={() => run(onJoin, 'Défi rejoint ! Il apparaît maintenant dans vos objectifs.')}
          >
            Rejoindre le défi
          </Button>
        )}
        {canJoin && !isJoined && (
          <span className="challenge-note">
            <svg className="challenge-note__arrow text-brand" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M38 13c-8 5-20 2-34-8" />
              <path d="M3 13 4 5l8-1" />
            </svg>
            <HandwrittenNote className="text-[22px]">on y va ensemble ?</HandwrittenNote>
          </span>
        )}
      </div>

      {feedback ? (
        <p
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`mt-4 text-[13px] font-semibold ${feedback.type === 'error' ? 'text-brand' : 'text-success'}`}
        >
          {feedback.text}
          {feedback.type === 'success' && isJoined && (
            <Link to="/objectifs" className="ml-1.5 underline">
              Voir mes objectifs
            </Link>
          )}
        </p>
      ) : (
        !canJoin && !isJoined && <p className="mt-4 text-[13px] text-ink-soft">{UNAVAILABLE_MESSAGES[status]}</p>
      )}
    </div>
  )
}

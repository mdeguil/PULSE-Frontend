import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../../../components/ui/Button'
import ConfirmButton from '../../../components/ui/ConfirmButton'
import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import type { Challenge, ChallengeStatus } from '../../../types/challenge.types'
import { getErrorMessage } from '../../../utils/errorMessages'
import { formatNumber, getBaseUnit } from '../../../utils/format'

const UNAVAILABLE_MESSAGES: Partial<Record<ChallengeStatus, string>> = {
  UPCOMING: 'Ce défi n’a pas encore commencé : vous pourrez le rejoindre dès son ouverture.',
  CLOSED: 'Ce défi est terminé et ne peut plus être rejoint.',
}

interface ChallengeActionsProps {
  challenge: Challenge
  onJoin: () => Promise<void>
  onLeave: () => Promise<void>
}

type Feedback = { type: 'success' | 'error'; text: string }

export default function ChallengeActions({ challenge, onJoin, onLeave }: ChallengeActionsProps) {
  const [isPending, setIsPending] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const { joined, joinable, status } = challenge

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
      {joined && (
        <p className="mb-4 bg-page px-4 py-3 text-[14px] text-ink">
          <strong>Vous participez à ce défi.</strong> Votre progression : {formatNumber(challenge.myProgressValue ?? 0)} /{' '}
          {formatNumber(challenge.targetValue)} {getBaseUnit(challenge.unit)}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {joined && (
          <ConfirmButton
            label="Quitter le défi"
            question="Quitter ce défi ?"
            confirmLabel="Oui, quitter"
            disabled={isPending}
            onConfirm={() => run(onLeave, 'Vous avez quitté ce défi.')}
          />
        )}
        {joinable && (
          <>
            <Button disabled={isPending} onClick={() => run(onJoin, 'Défi rejoint ! Il apparaît maintenant dans vos objectifs.')}>
              Rejoindre le défi
            </Button>
            <span className="challenge-note">
              <svg className="challenge-note__arrow text-brand" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M38 13c-8 5-20 2-34-8" />
                <path d="M3 13 4 5l8-1" />
              </svg>
              <HandwrittenNote className="text-[22px]">on y va ensemble ?</HandwrittenNote>
            </span>
          </>
        )}
      </div>

      {feedback ? (
        <p
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`mt-4 text-[13px] font-semibold ${feedback.type === 'error' ? 'text-brand' : 'text-success'}`}
        >
          {feedback.text}
          {feedback.type === 'success' && joined && (
            <Link to="/objectifs" className="ml-1.5 underline">
              Voir mes objectifs
            </Link>
          )}
        </p>
      ) : (
        !joined && !joinable && <p className="text-[13px] text-ink-soft">{UNAVAILABLE_MESSAGES[status]}</p>
      )}
    </div>
  )
}

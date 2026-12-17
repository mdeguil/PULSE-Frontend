import { useState } from 'react'
import Button from './Button'

interface ConfirmButtonProps {
  label: string
  question: string
  confirmLabel: string
  disabled?: boolean
  onConfirm: () => void
}

export default function ConfirmButton({ label, question, confirmLabel, disabled = false, onConfirm }: ConfirmButtonProps) {
  const [isAsking, setIsAsking] = useState(false)

  if (!isAsking) {
    return (
      <Button variant="secondary" disabled={disabled} onClick={() => setIsAsking(true)}>
        {label}
      </Button>
    )
  }

  return (
    <div role="group" aria-label={question} className="flex flex-wrap items-center gap-3">
      <span className="text-[14px] font-semibold text-ink">{question}</span>
      <Button
        disabled={disabled}
        onClick={() => {
          setIsAsking(false)
          onConfirm()
        }}
      >
        {confirmLabel}
      </Button>
      <Button variant="secondary" onClick={() => setIsAsking(false)}>
        Annuler
      </Button>
    </div>
  )
}

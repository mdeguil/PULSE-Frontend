interface ProgressBarProps {
  ratio: number
  isComplete?: boolean
  label: string
}

export default function ProgressBar({ ratio, isComplete = false, label }: ProgressBarProps) {
  const percent = Math.round(Math.min(Math.max(ratio, 0), 1) * 100)

  return (
    <div
      className="h-2.5 w-full bg-track"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <div className={`h-full ${isComplete ? 'bg-success' : 'bg-brand'}`} style={{ width: `${percent}%` }} />
    </div>
  )
}

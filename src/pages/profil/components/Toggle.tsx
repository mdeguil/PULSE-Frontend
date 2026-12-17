interface ToggleProps {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export default function Toggle({ id, label, checked, onChange }: ToggleProps) {
  return (
    <div className="flex h-14 items-center justify-between gap-4 bg-page px-4">
      <span id={`${id}-label`} className="text-[15px] font-bold text-ink">
        {label}
      </span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        onClick={() => onChange(!checked)}
        className={`flex h-7 w-12 shrink-0 cursor-pointer items-center p-1 transition-colors ${checked ? 'bg-brand' : 'bg-line'}`}
      >
        <span className={`size-5 bg-white transition-transform ${checked ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  )
}

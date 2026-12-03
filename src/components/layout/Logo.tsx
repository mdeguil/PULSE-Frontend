export default function Logo() {
  return (
    <a href="/" className="flex items-center gap-2.5 text-[22px] font-bold tracking-tight text-ink">
      <span className="flex size-[34px] items-center justify-center rounded-lg bg-gradient-to-br from-logo-from to-logo-to">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      </span>
      PULSE
    </a>
  )
}

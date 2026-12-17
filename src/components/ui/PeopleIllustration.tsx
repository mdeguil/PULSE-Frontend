export default function PeopleIllustration({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 470 178" preserveAspectRatio="xMaxYMax slice" fill="none" aria-hidden="true">
      <path d="M0 27h70l12-25 14 56 13-45 10 14h351" stroke="#e0b7b2" strokeWidth="3" strokeLinejoin="round" />
      <path d="M337 30c-6-12 6-22 14-14l3 3 3-3c8-8 20 2 14 14-4 8-17 17-17 17s-13-9-17-17Z" fill="#b3403f" />
      <circle cx="235" cy="90" r="19" fill="#ffffff" />
      <path d="M204 178c0-38 14-61 31-61s31 23 31 61Z" fill="#b3403f" />
      <circle cx="374" cy="98" r="17" fill="#ffffff" />
      <path d="M346 178c0-35 12-56 28-56s28 21 28 56Z" fill="#b3403f" />
      <circle cx="305" cy="74" r="24" fill="#b3403f" />
      <path d="M266 178c0-50 17-80 39-80s39 30 39 80Z" fill="#548888" />
    </svg>
  )
}

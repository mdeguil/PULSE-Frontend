import { Link } from 'react-router'

const NAV_ITEMS = [
  { label: 'Mon espace', href: '/' },
  { label: 'Objectifs', href: '/objectifs' },
  { label: 'Défis', href: '/defis' },
  { label: 'Progression', href: '/progression' },
]

export default function NavBar({ activeHref }: { activeHref: string }) {
  return (
    <nav className="order-last flex w-full overflow-x-auto bg-white p-[5px] shadow-card md:order-none md:w-auto" aria-label="Navigation principale">
      {NAV_ITEMS.map(({ label, href }) => {
        const isActive = href === activeHref
        return (
          <Link
            key={href}
            to={href}
            aria-current={isActive ? 'page' : undefined}
            className={`shrink-0 px-2.5 py-1.5 text-[14px] md:px-[17px] md:text-[15px] font-medium whitespace-nowrap transition-colors ${isActive ? 'bg-brand text-white' : 'text-ink-soft hover:text-brand'}`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

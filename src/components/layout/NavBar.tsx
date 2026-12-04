import { Link } from 'react-router'

const NAV_ITEMS = [
  { label: 'Mon espace', href: '/' },
  { label: 'Objectifs', href: '/objectifs' },
  { label: 'Défis', href: '/defis' },
  { label: 'Progression', href: '/progression' },
]

const ADMIN_ITEM = { label: 'Administration', href: '/admin' }

interface NavBarProps {
  activeHref: string
  isAdmin?: boolean
}

export default function NavBar({ activeHref, isAdmin = false }: NavBarProps) {
  const items = isAdmin ? [...NAV_ITEMS, ADMIN_ITEM] : NAV_ITEMS

  return (
    <nav className="flex bg-white p-[5px] shadow-card" aria-label="Navigation principale">
      {items.map(({ label, href }) => {
        const isActive = href === activeHref
        return (
          <Link
            key={href}
            to={href}
            aria-current={isActive ? 'page' : undefined}
            className={`px-[17px] py-1.5 text-[15px] font-medium transition-colors ${isActive ? 'bg-brand text-white' : href === ADMIN_ITEM.href ? 'text-success hover:text-brand' : 'text-ink-soft hover:text-brand'}`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

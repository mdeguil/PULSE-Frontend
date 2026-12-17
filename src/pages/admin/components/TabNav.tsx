import { NavLink } from 'react-router'

interface TabNavProps {
  label: string
  tabs: { label: string; to: string }[]
}

export default function TabNav({ label, tabs }: TabNavProps) {
  return (
    <nav className="inline-flex bg-white p-1 shadow-card" aria-label={label}>
      {tabs.map(({ label: tabLabel, to }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `px-[17px] py-2 text-[15px] font-medium transition-colors ${isActive ? 'bg-brand text-white' : 'text-ink-soft hover:text-brand'}`
          }
        >
          {tabLabel}
        </NavLink>
      ))}
    </nav>
  )
}

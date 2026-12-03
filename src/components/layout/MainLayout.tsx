import type { ReactNode } from 'react'
import { useCurrentUser } from '../../hooks/useCurrentUser'
import Logo from './Logo'
import NavBar from './NavBar'
import UserBadge from './UserBadge'

interface MainLayoutProps {
  activeHref: string
  children: ReactNode
}

export default function MainLayout({ activeHref, children }: MainLayoutProps) {
  const user = useCurrentUser()

  return (
    <div className="min-h-svh bg-page font-sans text-ink">
      <div className="mx-auto w-full max-w-[988px] px-5 pb-16">
        <header className="flex items-center justify-between pt-4">
          <Logo />
          <NavBar activeHref={activeHref} />
          <div className="min-w-[110px] text-right">{user && <UserBadge displayName={user.displayName} />}</div>
        </header>
        <main className="pt-[58px]">{children}</main>
      </div>
    </div>
  )
}

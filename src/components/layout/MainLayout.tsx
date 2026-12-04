import type { ReactNode } from 'react'
import { Link } from 'react-router'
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
          <NavBar activeHref={activeHref} isAdmin={user?.role === 'FUNCTIONAL_ADMIN'} />
          <div className="flex min-w-[110px] justify-end">
            {user && (
              <Link
                to="/profil"
                aria-current={activeHref === '/profil' ? 'page' : undefined}
                aria-label={`${user.displayName} : mon profil et mes préférences`}
                className="transition-opacity hover:opacity-75"
              >
                <UserBadge displayName={user.displayName} />
              </Link>
            )}
          </div>
        </header>
        <main className="pt-[58px]">{children}</main>
      </div>
    </div>
  )
}

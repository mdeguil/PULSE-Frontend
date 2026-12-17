import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import Logo from './Logo'
import LogoutButton from './LogoutButton'
import NavBar from './NavBar'
import UserBadge from './UserBadge'

interface MainLayoutProps {
  activeHref: string
  children: ReactNode
}

export default function MainLayout({ activeHref, children }: MainLayoutProps) {
  const { user } = useAuth()

  return (
    <div className="min-h-svh bg-page font-sans text-ink">
      <div className="mx-auto w-full max-w-[988px] px-5 pb-16">
        <header className="flex flex-wrap items-center justify-between gap-y-3 pt-4">
          <Logo />
          <NavBar activeHref={activeHref} />
          <div className="flex items-center justify-end gap-4 md:order-last">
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
            <LogoutButton />
          </div>
        </header>
        <main className="pt-8 md:pt-[58px]">{children}</main>
      </div>
    </div>
  )
}

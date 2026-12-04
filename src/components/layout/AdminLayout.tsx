import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { CurrentUser } from '../../types/user.types'
import Logo from './Logo'
import UserBadge from './UserBadge'

interface AdminLayoutProps {
  user: CurrentUser
  children: ReactNode
}

export default function AdminLayout({ user, children }: AdminLayoutProps) {
  return (
    <div className="min-h-svh bg-page font-sans text-ink">
      <header className="bg-success">
        <div className="mx-auto flex h-[60px] w-full max-w-[988px] items-center justify-between px-5">
          <Logo label="Administration PULSE" href="/admin" light />
          <div className="flex items-center gap-5">
            <Link to="/" className="text-[14px] font-semibold text-white/85 transition-colors hover:text-white">
              Mon espace
            </Link>
            <div className="flex items-center gap-2">
              <Link
                to="/profil"
                aria-label={`${user.displayName} : mon profil et mes préférences`}
                className="transition-opacity hover:opacity-80"
              >
                <UserBadge displayName={user.displayName} light />
              </Link>
              <span className="ml-2 bg-white/10 px-2 py-1.5 text-[11px] font-medium tracking-wide text-white">{user.role}</span>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[988px] px-5 pt-10 pb-16">{children}</main>
    </div>
  )
}

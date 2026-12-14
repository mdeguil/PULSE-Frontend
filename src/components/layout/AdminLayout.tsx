import type { ReactNode } from 'react'
import type { CurrentUser } from '../../types/user.types'
import Logo from './Logo'
import LogoutButton from './LogoutButton'
import UserBadge from './UserBadge'

interface AdminLayoutProps {
  user: CurrentUser
  children: ReactNode
}

export default function AdminLayout({ user, children }: AdminLayoutProps) {
  return (
    <div className="min-h-svh bg-page font-sans text-ink">
      <header className="bg-success">
        <div className="mx-auto flex min-h-[60px] w-full max-w-[988px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-2.5">
          <Logo label="Administration PULSE" href="/admin" light />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex items-center gap-2">
              <UserBadge displayName={user.displayName} light />
              <span className="ml-2 bg-white/10 px-2 py-1.5 text-[11px] font-medium tracking-wide text-white">{user.role}</span>
            </div>
            <LogoutButton light />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[988px] px-5 pt-10 pb-16">{children}</main>
    </div>
  )
}

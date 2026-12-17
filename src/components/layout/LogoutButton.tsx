import { useAuth } from '../../hooks/useAuth'

export default function LogoutButton({ light = false }: { light?: boolean }) {
  const { logout } = useAuth()

  return (
    <button
      type="button"
      onClick={logout}
      className={`cursor-pointer text-[14px] font-semibold transition-colors ${light ? 'text-white/85 hover:text-white' : 'text-ink-soft hover:text-brand'}`}
    >
      Se déconnecter
    </button>
  )
}

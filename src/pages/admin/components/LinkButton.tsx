import { Link } from 'react-router'

export default function LinkButton({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="inline-flex h-[33px] items-center border border-line bg-white px-4 text-[14px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
    >
      {children}
    </Link>
  )
}

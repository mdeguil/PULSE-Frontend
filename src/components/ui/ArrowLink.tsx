import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface ArrowLinkProps {
  href: string
  children: ReactNode
  className?: string
}

export default function ArrowLink({ href, children, className = 'text-brand' }: ArrowLinkProps) {
  return (
    <Link to={href} className={`group inline-flex items-center gap-2.5 text-[15px] font-bold ${className}`}>
      {children}
      <svg viewBox="0 0 16 16" className="size-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
      </svg>
    </Link>
  )
}

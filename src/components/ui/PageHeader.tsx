import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  highlight: string
  subtitle: string
  action?: ReactNode
}

export default function PageHeader({ title, highlight, subtitle, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
      <div>
        <h1 className="text-[36px] leading-tight font-bold tracking-tight text-ink">
          {title}{' '}
          <span className="relative inline-block">
            {highlight}
            <svg className="absolute -bottom-1.5 -left-1 h-2 w-[calc(100%+8px)]" viewBox="0 0 160 8" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 6C40 2 70 3 95 3.5S140 2 158 5" fill="none" stroke="#e0a9a6" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="mt-2.5 text-[17px] text-ink-soft">{subtitle}</p>
      </div>
      {action}
    </div>
  )
}

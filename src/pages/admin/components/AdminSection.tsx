import type { ReactNode } from 'react'
import PageHeader from '../../../components/ui/PageHeader'
import TabNav from '../../../components/ui/TabNav'

const ADMIN_TABS = [
  { label: 'Défis', to: '/admin/defis' },
  { label: 'Contenus (secondaire)', to: '/admin/contenus' },
]

interface AdminSectionProps {
  title: string
  subtitle: string
  action?: ReactNode
  children: ReactNode
}

export default function AdminSection({ title, subtitle, action, children }: AdminSectionProps) {
  return (
    <>
      <PageHeader title="" highlight={title} subtitle={subtitle} action={action} />
      <div className="mt-[22px]">
        <TabNav label="Sections de l’administration" tabs={ADMIN_TABS} />
      </div>
      <div className="mt-[18px] flex flex-col gap-[17px]">{children}</div>
    </>
  )
}

import { getInitials } from '../../utils/helpers'

export default function UserBadge({ displayName }: { displayName: string }) {
  return (
    <div className="flex items-center gap-2 text-[15px] font-medium text-ink">
      <span className="flex size-[35px] items-center justify-center bg-surface text-[15px] font-medium text-brand" aria-hidden="true">
        {getInitials(displayName)}
      </span>
      {displayName}
    </div>
  )
}

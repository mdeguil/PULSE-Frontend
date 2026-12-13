import type { ReactNode } from 'react'
import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import IconBox from '../../../components/ui/IconBox'
import type { Preference } from '../../../types/preference.types'
import { getInitials } from '../../../utils/helpers'

const NOT_DEFINED = 'à définir'

function SummaryRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <li className="flex items-center gap-3 border-t border-line py-4">
      <IconBox className="bg-white">{icon}</IconBox>
      <div>
        <p className="text-[13px] text-ink-soft">{label}</p>
        <p className="text-[15px] font-bold text-ink">{value}</p>
      </div>
    </li>
  )
}

interface ProfileSummaryProps {
  displayName: string
  preference: Preference | null
}

export default function ProfileSummary({ displayName, preference }: ProfileSummaryProps) {
  const reminder = !preference
    ? NOT_DEFINED
    : preference.reminderFrequency === 'AUCUN'
      ? 'AUCUN'
      : `${preference.reminderFrequency} · ${preference.preferredTime}`

  return (
    <aside className="bg-surface px-[27px] pt-[27px] pb-5" aria-labelledby="profile-summary-title">
      <h2 id="profile-summary-title" className="text-[13px] font-semibold text-ink-muted">
        Profil de référence
      </h2>
      <div className="mt-4 mb-4 flex items-center gap-3">
        <span className="flex size-[68px] items-center justify-center border-4 border-white bg-surface text-[24px] font-medium text-brand" aria-hidden="true">
          {getInitials(displayName)}
        </span>
        <div>
          <p className="text-[24px] leading-tight font-bold tracking-tight text-ink">{displayName}</p>
          <HandwrittenNote className="inline-block -rotate-3 text-[20px]">c’est vous !</HandwrittenNote>
        </div>
      </div>

      <ul>
        <SummaryRow
          label="Thème prioritaire"
          value={preference?.priorityTheme ?? NOT_DEFINED}
          icon={
            <>
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="2" />
            </>
          }
        />
        <SummaryRow
          label="Notifications"
          value={preference ? (preference.notifications ? 'activées' : 'désactivées') : NOT_DEFINED}
          icon={<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20.5a2 2 0 0 0 4 0" />}
        />
        <SummaryRow
          label="Rappel"
          value={reminder}
          icon={
            <>
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </>
          }
        />
        <SummaryRow
          label="Participation aux défis"
          value={preference ? (preference.challengeParticipation ? 'oui' : 'non') : NOT_DEFINED}
          icon={<path d="M6 21V4M6 4h11l-2 4 2 4H6" />}
        />
      </ul>
    </aside>
  )
}

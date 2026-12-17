import ArrowLink from '../../../components/ui/ArrowLink'
import { CATEGORY_LABELS, PREFERRED_TIME_LABELS } from '../../../constants/labels'
import type { Preference } from '../../../types/preference.types'

export default function PreferencesStrip({ preference }: { preference: Preference }) {
  const reminders =
    preference.reminderFrequency === 'AUCUN' ? 'aucun rappel' : `rappels ${PREFERRED_TIME_LABELS[preference.preferredTime]}`

  return (
    <section className="flex h-[54px] items-center justify-between gap-4 border-2 border-dashed border-line px-6" aria-label="Mes préférences">
      <p className="flex items-center gap-3 text-[15px] text-ink-soft">
        <svg viewBox="0 0 24 24" className="size-[18px] text-brand" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        </svg>
        <span>
          <strong className="font-bold text-ink">Préférences</strong> · {CATEGORY_LABELS[preference.priorityTheme]} · {reminders}
        </span>
      </p>
      <ArrowLink href="/profil">Modifier mes préférences</ArrowLink>
    </section>
  )
}

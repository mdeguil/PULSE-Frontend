import HandwrittenNote from '../../../components/ui/HandwrittenNote'
import HighlightedText from './HighlightedText'
import { pluralize } from '../../../utils/format'
import PeopleIllustration from '../../../components/ui/PeopleIllustration'

interface WelcomeBannerProps {
  firstName: string
  streakDays: number | null
}

export default function WelcomeBanner({ firstName, streakDays }: WelcomeBannerProps) {
  return (
    <section className="relative flex overflow-hidden bg-surface px-6 pt-8 pb-8 md:h-[224px] md:pt-[42px] md:pb-0 md:pl-11" aria-labelledby="welcome-title">
      <div className="relative z-10">
        <h1 id="welcome-title" className="text-[34px] leading-tight font-bold tracking-tight text-ink md:text-[46px]">
          Bonjour <HighlightedText>{firstName}</HighlightedText> !
        </h1>
        <p className="mt-2 text-[17px] text-ink-soft">Voici un aperçu de votre espace personnel.</p>

        {streakDays !== null && streakDays > 0 && (
          <div className="mt-[22px] flex flex-wrap items-center gap-3">
            <p className="flex h-[43px] items-center gap-2 bg-white pr-[13px] pl-2 text-[15px] font-semibold text-ink">
              <span className="flex size-[27px] items-center justify-center bg-surface text-brand" aria-hidden="true">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 14.5a4.5 4.5 0 0 0 4.5-4.5c0-2.8-2.5-4.5-3.5-8-1.5 1.5-2 3.2-1.8 5C6.300 6 5.700 5.500 5.500 4.500 4.300 5.800 3.500 7.600 3.500 10A4.5 4.5 0 0 0 8 14.5Z" />
                  <path d="M8 14.5c-1.2 0-2-.9-2-2.1 0-1.400 1.200-2.100 1.500-3.400.9.8 2.500 1.900 2.500 3.400 0 1.200-.8 2.100-2 2.100Z" />
                </svg>
              </span>
              {pluralize(streakDays, 'jour', 'jours')} de suivi d’affilée
            </p>
            <span className="welcome-note">
              <svg className="welcome-note__arrow text-brand" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M38 4C26 2 14 6 4 18" />
                <path d="M3 9 4 18l9-1" />
              </svg>
              <HandwrittenNote className="text-[22px]">belle régularité !</HandwrittenNote>
            </span>
          </div>
        )}
      </div>
      <PeopleIllustration className="absolute right-0 bottom-0 hidden h-[178px] w-[470px] md:block" />
    </section>
  )
}

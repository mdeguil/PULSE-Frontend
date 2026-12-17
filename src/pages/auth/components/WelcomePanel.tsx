export default function WelcomePanel() {
  return (
    <section className="relative h-[575px] overflow-hidden bg-success px-11 pt-[46px] text-white" aria-labelledby="welcome-title">
      <p className="welcome-tagline font-hand text-[26px] text-surface">votre espace bien-être</p>
      <h2 id="welcome-title" className="mt-1 text-[46px] leading-[1.08] font-bold tracking-tight">
        Bienvenue dans
        <br />
        <span className="relative inline-block">
          PULSE
          <svg className="absolute -bottom-2 -left-1 h-2.5 w-[calc(100%+8px)]" viewBox="0 0 160 8" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6C40 2 70 3 95 3.5S140 2 158 5" fill="none" stroke="#a9bfbd" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </span>
      </h2>
      <p className="mt-6 max-w-[360px] text-[17px] leading-relaxed text-white/85">
        Votre espace personnel pour suivre vos objectifs, vos défis et votre progression.
      </p>

      <div className="privacy-card mt-8 mr-10 flex gap-4 bg-page px-[18px] py-5 text-ink">
        <span className="flex size-10 shrink-0 items-center justify-center bg-surface" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3 5 6v5.5c0 4.3 2.9 7.8 7 9.5 4.1-1.7 7-5.2 7-9.5V6l-7-3Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </span>
        <div>
          <p className="text-[15px] font-bold">Confidentialité</p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">Votre employeur n’accède pas à vos données individuelles.</p>
        </div>
      </div>

      <svg className="absolute bottom-0 left-0 h-[190px] w-full" viewBox="0 0 532 190" preserveAspectRatio="xMaxYMax meet" fill="none" aria-hidden="true">
        <path d="M24 35h106l12-29 15 60 12-45 8 14h307" stroke="#8fa9a7" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M404 38c-6-12 6-22 14-14l3 3 3-3c8-8 20 2 14 14-4 8-17 17-17 17s-13-9-17-17Z" fill="#f3ece2" />
        <circle cx="298" cy="99" r="19" fill="#f3ece2" />
        <path d="M266 190c0-40 14-64 32-64s32 24 32 64Z" fill="#b3403f" />
        <circle cx="441" cy="107" r="17" fill="#f3ece2" />
        <path d="M412 190c0-36 13-59 29-59s29 23 29 59Z" fill="#b3403f" />
        <circle cx="370" cy="82" r="24" fill="#f3ece2" />
        <path d="M330 190c0-48 18-75 40-75s40 27 40 75Z" fill="#f3ece2" />
      </svg>
    </section>
  )
}

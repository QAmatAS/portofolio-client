import { content } from '../data/content'

export function Hero() {
  const [firstWord, ...restWords] = content.name.split(' ')

  return (
    <section id="top" className="relative scroll-mt-24 pb-20 pt-14 sm:pt-20 lg:pb-28">
      <div className="shell grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-3.5 py-1.5 text-xs text-ink-soft backdrop-blur-sm"
            data-reveal
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
            </span>
            {content.availability}
          </p>

          <p className="eyebrow mb-5" data-reveal style={{ transitionDelay: '60ms' }}>
            {content.role}
          </p>

          <h1
            className="font-display text-[clamp(3.4rem,9vw,6.6rem)] leading-[0.92] tracking-[-0.02em]"
            data-reveal
            style={{ transitionDelay: '120ms' }}
          >
            {firstWord}{' '}
            <span className="bg-gradient-to-r from-[#2c5f8a] via-[#3388ad] to-[#2f9d92] bg-clip-text italic text-transparent">
              {restWords.join(' ')}
            </span>
          </h1>

          <div
            aria-hidden="true"
            className="mt-4 h-1.5 w-40 -rotate-1 rounded-full bg-gradient-to-r from-sky-wash via-mint-wash to-transparent"
            data-reveal
            style={{ transitionDelay: '180ms' }}
          />

          <p
            className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft"
            data-reveal
            style={{ transitionDelay: '220ms' }}
          >
            {content.tagline}
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-3"
            data-reveal
            style={{ transitionDelay: '280ms' }}
          >
            <a href="#work" className="btn-primary">
              View selected work
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#contact" className="btn-ghost">
              Get in touch
            </a>
          </div>

          <div
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft"
            data-reveal
            style={{ transitionDelay: '340ms' }}
          >
            {content.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1 transition-colors hover:text-ink"
              >
                {social.label}
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" aria-hidden="true">
                  <path
                    d="M3 9L9 3M4 3h5v5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-[22rem]"
          data-reveal
          style={{ transitionDelay: '260ms' }}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-10 rounded-[46%_54%_52%_48%/54%_46%_54%_46%] bg-gradient-to-br from-sky-mist via-white/30 to-mint-mist blur-2xl"
          />

          {/* Swap this block for your own photo: <img src="/portrait.jpg" alt="..." className="h-full w-full object-cover" /> */}
          <div className="card relative aspect-[4/5] overflow-hidden !rounded-[45%_55%_48%_52%/52%_48%_55%_45%]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,#dcf0fb,transparent_58%),radial-gradient(circle_at_76%_82%,#d8f4ee,transparent_62%)]"
            />
            <div className="absolute inset-4 rounded-[42%_58%_46%_54%/54%_44%_56%_46%] border border-white/70" />
            <div className="relative flex h-full flex-col items-center justify-center gap-3">
              <span className="bg-gradient-to-br from-[#2c5f8a] to-[#2aa89c] bg-clip-text font-display text-7xl italic text-transparent">
                {content.initials}
              </span>
              <span className="text-[10px] uppercase tracking-[0.34em] text-ink-soft/70">
                Portrait
              </span>
            </div>
          </div>

          <div className="absolute -bottom-5 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/80 bg-white/70 px-4 py-2.5 shadow-[0_18px_40px_-28px_rgba(56,86,128,0.6)] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-sky-wash to-aqua-soft" />
            <span className="text-xs text-ink-soft">{content.location}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

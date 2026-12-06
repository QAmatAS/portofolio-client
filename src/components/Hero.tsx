import { content } from '../data/content'

export function Hero() {
  const [firstWord, ...restWords] = content.name.split(' ')

  return (
    <section id="top" className="relative scroll-mt-24 pb-4 pt-5 sm:pt-7">
      <div className="shell grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="bento relative flex flex-col justify-between overflow-hidden p-7 sm:p-10 lg:col-span-7 lg:row-span-2">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-sky-mist to-mint-mist opacity-80 blur-2xl"
          />

          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3.5 py-1.5 text-xs text-ink-soft backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
              </span>
              {content.availability}
            </p>

            <p className="eyebrow mt-7">{content.role}</p>

            <h1 className="mt-4 font-display text-[clamp(3.2rem,7vw,5.9rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
              {firstWord}{' '}
              <span className="bg-gradient-to-r from-[#2c5f8a] via-[#3388ad] to-[#2aa89c] bg-clip-text text-transparent">
                {restWords.join(' ')}
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-ink-soft">{content.tagline}</p>
          </div>

          <div className="relative mt-10">
            <div className="flex flex-wrap items-center gap-3">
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

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/70 pt-5 text-sm text-ink-soft">
              {content.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1 font-medium transition-colors hover:text-ink"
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
        </div>

        <div className="bento overflow-hidden p-3 lg:col-span-5">
          <div className="relative aspect-square overflow-hidden rounded-[1.4rem]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,#dcf0fb,transparent_58%),radial-gradient(circle_at_76%_82%,#d8f4ee,transparent_62%)]" />
            <div className="absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-mint-wash/40 blur-2xl" />
            <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-sky-wash/40 blur-2xl" />

            <div className="relative flex h-full flex-col items-center justify-center gap-2">
              <span className="bg-gradient-to-br from-[#2c5f8a] to-[#2aa89c] bg-clip-text font-display text-8xl font-bold tracking-[-0.03em] text-transparent">
                {content.initials}
              </span>
              <span className="text-[10px] uppercase tracking-[0.32em] text-ink-soft/70">
                Portrait
              </span>
            </div>

            <span className="absolute right-4 top-4 rounded-full border border-white/80 bg-white/60 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-ink-soft backdrop-blur-sm">
              Fig. 01
            </span>

            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-sky-wash to-aqua-soft" />
              <span className="text-[11px] text-ink-soft">{content.location}</span>
            </div>
          </div>
        </div>

        <div className="bento overflow-hidden lg:col-span-5">
          <div className="grid grid-cols-2 divide-x divide-line/70">
            <div className="p-5 sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft/70">Experience</p>
              <p className="mt-2 font-display text-xl font-semibold">4+ years</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft/70">Currently</p>
              <p className="mt-2 font-display text-xl font-semibold">Open to work</p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-line/70 px-5 py-4 sm:px-6">
            <span className="text-xs text-ink-soft">{content.location}</span>
            <span className="h-2 w-2 rounded-full bg-aqua" />
          </div>
        </div>
      </div>
    </section>
  )
}

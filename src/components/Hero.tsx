import { content } from '../data/content'

const clients = ['Northwind', 'Ledger', 'Pulse', 'Fieldnote', 'Atlas']

export function Hero() {
  return (
    <section id="top" className="scroll-mt-24">
      <div className="shell pt-14 sm:pt-20">
        <div className="grid gap-10 border-b border-line pb-12 sm:pb-16 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div data-reveal>
            <p className="eyebrow">Independent designer &amp; developer</p>
            <h1 className="display mt-6 text-[clamp(3.4rem,8.5vw,7.4rem)]">
              {content.headline.lead}
              <br />
              <span className="text-muted">{content.headline.tail}</span>
            </h1>
            <p className="mt-8 max-w-md text-[15px] leading-7 text-muted">{content.tagline}</p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href="#contact" className="btn-dark">
                Start a project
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
              <a
                href="#work"
                className="link-line text-sm font-medium underline-offset-4 hover:text-muted"
              >
                View selected work
              </a>
            </div>
          </div>

          <div
            className="space-y-5 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
            data-reveal
            style={{ transitionDelay: '120ms' }}
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Availability</p>
              <p className="mt-1.5 flex items-center gap-2 text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Booking Q1 2027
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Focus</p>
              <p className="mt-1.5 text-sm">Product design &amp; frontend</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Based in</p>
              <p className="mt-1.5 text-sm">{content.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl bg-line" data-reveal>
          <div className="relative aspect-[21/9]">
            <img
              src={content.featuredProject.image}
              alt={`${content.featuredProject.title} project preview`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/15" />

            <span className="absolute left-6 top-5 rounded-full bg-black/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.26em] text-white/85 backdrop-blur-sm">
              Fig. 01 — Featured project
            </span>
            <span className="absolute right-6 top-5 rounded-full bg-black/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.26em] text-white/85 backdrop-blur-sm">
              {content.featuredProject.year}
            </span>

            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/65">
                  {content.featuredProject.meta}
                </p>
                <p className="mt-1.5 font-display text-3xl tracking-[-0.03em] text-white sm:text-5xl">
                  {content.featuredProject.title}
                </p>
              </div>
              <span className="hidden text-xs text-white/70 sm:inline">View project ↗</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-line py-5">
          {clients.map((client) => (
            <span
              key={client}
              className="text-[11px] uppercase tracking-[0.22em] text-muted/80"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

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

        <div className="mt-10 overflow-hidden rounded-2xl" data-reveal>
          <div className="relative aspect-[21/9] bg-[linear-gradient(135deg,#e9e8e2,#d9d9d1_55%,#c9cac0)]">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(20,22,19,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,22,19,0.06) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
              }}
            />
            <span className="absolute left-6 top-5 text-[10px] uppercase tracking-[0.26em] text-ink/50">
              Fig. 01 — Featured project
            </span>
            <span className="absolute bottom-5 right-6 text-[10px] uppercase tracking-[0.26em] text-ink/50">
              2025
            </span>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="font-display text-4xl tracking-[-0.04em] text-ink/20 sm:text-6xl">
                  Northwind Studio
                </p>
                <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-ink/40">
                  Architecture portfolio — 2025
                </p>
              </div>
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

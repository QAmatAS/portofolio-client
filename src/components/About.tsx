import { content } from '../data/content'

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line">
      <div className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
        <div data-reveal>
          <p className="eyebrow">About</p>
          <div className="relative mt-6 aspect-[4/5] overflow-hidden rounded-2xl bg-[linear-gradient(150deg,#e7e6df,#d6d6cd_60%,#c6c7bc)]">
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-6xl font-medium tracking-[-0.04em] text-ink/25">
                {content.initials}
              </span>
            </div>
            <span className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.24em] text-ink/45">
              Portrait
            </span>
            <span className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-ink/45">
              <span>{content.name}</span>
              <span>Fig. 02</span>
            </span>
          </div>
        </div>

        <div data-reveal style={{ transitionDelay: '100ms' }}>
          <h2 className="display text-3xl sm:text-4xl">{content.about.title}</h2>

          <div className="mt-6 space-y-4 text-[15px] leading-7 text-muted">
            {content.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-9 grid border-t border-line sm:grid-cols-2">
            {content.about.facts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-4 sm:pr-6">
                <dt className="text-[10px] uppercase tracking-[0.22em] text-muted/80">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-7 text-sm text-muted">
            Currently taking on a small number of projects for {new Date().getFullYear()}.
          </p>
        </div>
      </div>
    </section>
  )
}

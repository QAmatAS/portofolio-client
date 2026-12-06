import { content } from '../data/content'

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
        <div data-reveal>
          <p className="eyebrow mb-5">About</p>
          <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.01em] sm:text-5xl">
            {content.about.title}
          </h2>
          <div
            aria-hidden="true"
            className="mt-6 h-px w-24 bg-gradient-to-r from-pink-wash to-transparent"
          />
        </div>

        <div data-reveal style={{ transitionDelay: '100ms' }}>
          <div className="space-y-5 text-[15px] leading-8 text-ink-soft sm:text-base">
            {content.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-9 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
            {content.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[10px] uppercase tracking-[0.28em] text-ink-soft/70">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

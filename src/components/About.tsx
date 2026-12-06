import { content } from '../data/content'

const tints = ['tile-sky', 'tile-mint', '', 'tile-mint']

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-4 sm:py-6">
      <div className="shell grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="bento p-7 sm:p-9 lg:col-span-8">
          <p className="eyebrow">About</p>
          <h2 className="h2 mt-4">{content.about.title}</h2>

          <div className="mt-5 space-y-4 text-[15px] leading-7 text-ink-soft">
            {content.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:gap-5">
          {content.about.facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`bento flex min-h-[118px] flex-col justify-between p-5 ${tints[index % tints.length] ?? ''}`}
            >
              <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft/70">
                {fact.label}
              </p>
              <p className="mt-3 text-sm font-medium text-ink">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

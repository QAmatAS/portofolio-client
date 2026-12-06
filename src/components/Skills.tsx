import { content } from '../data/content'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow mb-5">Skills</p>
            <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.01em] sm:text-5xl">
              What I work with
            </h2>
          </div>
        </div>

        <div className="card mt-12 overflow-hidden" data-reveal style={{ transitionDelay: '80ms' }}>
          <div className="grid gap-10 p-7 sm:grid-cols-3 sm:p-10">
            {content.skills.map((group, index) => (
              <div
                key={group.group}
                className={
                  index > 0
                    ? 'sm:border-l sm:border-line sm:pl-10'
                    : undefined
                }
              >
                <h3 className="font-display text-xl italic text-ink/80">{group.group}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full border border-white/90 bg-gradient-to-br from-white/80 px-3 py-1.5 text-xs text-ink-soft ${
                        index === 1 ? 'to-mint-mist/60' : 'to-sky-mist/60'
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

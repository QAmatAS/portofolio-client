import { content } from '../data/content'

const tints = ['tile-sky', 'tile-mint', '']

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-4 sm:py-6">
      <div className="shell">
        <div className="bento flex flex-wrap items-end justify-between gap-4 px-7 py-6 sm:px-9">
          <div>
            <p className="eyebrow">Skills</p>
            <h2 className="h2 mt-3">What I work with</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-ink-soft">
            The tools and practices I reach for when turning an idea into something shipped.
          </p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:gap-5">
          {content.skills.map((group, index) => (
            <div
              key={group.group}
              className={`bento flex min-h-[210px] flex-col p-6 sm:p-7 ${tints[index % tints.length] ?? ''}`}
            >
              <h3 className="font-display text-lg font-semibold tracking-[-0.01em]">
                {group.group}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-ink-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-aqua/80" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

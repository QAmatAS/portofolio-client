import { content } from '../data/content'

const tints = {
  sky: 'tile-sky',
  mint: 'tile-mint',
} as const

const spans = ['md:col-span-1 lg:col-span-7', 'md:col-span-1 lg:col-span-5', 'md:col-span-2 lg:col-span-12']

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 py-4 sm:py-6">
      <div className="shell">
        <div className="bento flex flex-wrap items-end justify-between gap-4 px-7 py-6 sm:px-9">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="h2 mt-3">Things I’ve made</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-ink-soft">
            A few projects that show how I think, design, and build. Swap these for your own case
            studies.
          </p>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {content.projects.map((project, index) => (
            <a
              key={project.title}
              href={project.href}
              data-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`bento group relative flex flex-col justify-between overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_80px_-50px_rgba(40,80,125,0.6)] sm:p-8 ${tints[project.tone]} ${spans[index] ?? ''}`}
            >
              <span className="pointer-events-none absolute -bottom-6 right-4 font-display text-[7rem] font-bold leading-none text-ink/[0.05]">
                0{index + 1}
              </span>

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.28em] text-ink-soft/70">
                    {project.year}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/90 bg-white/70 text-ink-soft transition-all duration-300 group-hover:border-transparent group-hover:bg-ink group-hover:text-paper">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                      <path
                        d="M4 12L12 4M6 4h6v6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <h3
                  className={`mt-8 font-display font-semibold tracking-[-0.025em] ${
                    index === 2 ? 'text-3xl' : 'text-2xl'
                  }`}
                >
                  {project.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
                  {project.description}
                </p>
              </div>

              <ul className="relative mt-7 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-white/80 bg-white/50 px-2.5 py-1 text-[11px] text-ink-soft"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

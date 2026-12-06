import { content } from '../data/content'

const tones = {
  sky: 'from-sky-mist/90 via-white/70 to-white/40',
  mint: 'from-mint-mist/90 via-white/70 to-white/40',
} as const

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow mb-5">Selected work</p>
            <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.01em] sm:text-5xl">
              Things I’ve made
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-ink-soft">
            A few projects that show how I think, design, and build. Swap these for your own case
            studies.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.projects.map((project, index) => (
            <a
              key={project.title}
              href={project.href}
              data-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br p-7 shadow-[0_30px_70px_-55px_rgba(56,86,128,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_80px_-50px_rgba(56,86,128,0.6)] sm:p-8 ${
                tones[project.tone]
              } ${
                index === content.projects.length - 1 && content.projects.length % 2 === 1
                  ? 'md:col-span-2 lg:col-span-1'
                  : ''
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/50 blur-2xl transition-transform duration-700 group-hover:scale-125"
              />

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

                <h3 className="mt-9 font-display text-3xl leading-tight tracking-[-0.01em]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{project.description}</p>
              </div>

              <ul className="relative mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/80 bg-white/50 px-2.5 py-1 text-[11px] text-ink-soft"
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

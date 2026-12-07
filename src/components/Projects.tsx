import { Link } from 'react-router-dom'
import { content } from '../data/content'

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line">
      <div className="shell py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">Recent projects</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">
            A selection of recent engagements across product design and front-end development.
          </p>
        </div>

        <div className="mt-10 border-b border-line">
          {content.projects.map((project, index) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
              className="group flex flex-col gap-4 border-t border-line py-7 transition-colors hover:bg-accent-soft/40 sm:flex-row sm:items-center sm:justify-between sm:py-8"
            >
              <div className="flex items-center gap-5 sm:gap-7">
                <span className="text-[11px] text-muted">0{index + 1}</span>
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-md bg-line/60 sm:h-16 sm:w-24">
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-accent sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{project.tags.join(' · ')}</p>
                </div>
              </div>

              <div className="flex items-center gap-8 pl-10 text-sm text-muted sm:pl-0">
                <span>{project.year}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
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
            </Link>
          ))}
        </div>

        <Link
          to="/#contact"
          className="link-line mt-8 inline-flex items-center gap-2 text-sm font-medium"
        >
          Have a project in mind? Let’s talk
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  )
}

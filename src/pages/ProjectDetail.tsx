import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { content, type Project } from '../data/content'

export function ProjectDetail() {
  const { slug } = useParams()
  const projects = content.projects as Project[]
  const index = projects.findIndex((item) => item.slug === slug)
  const project = projects[index]

  useEffect(() => {
    if (!project) return
    document.title = `${project.title} — ${content.name}`
    return () => {
      document.title = `${content.name} — ${content.role}`
    }
  }, [project])

  if (!project) return <Navigate to="/" replace />

  const nextProject = projects[(index + 1) % projects.length] ?? project

  return (
    <main id="main">
      <article className="pb-16 pt-8 sm:pt-12">
        <div className="shell">
          <Link
            to="/#work"
            className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span> All work
          </Link>

          <header className="mt-8 grid gap-8 border-b border-line pb-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div>
              <p className="eyebrow">
                {project.tags.join(' · ')} — {project.year}
              </p>
              <h1 className="display mt-4 text-4xl sm:text-6xl">{project.title}</h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted">
                {project.description}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-muted/80">Role</dt>
                <dd className="mt-1.5 text-sm">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-muted/80">Timeline</dt>
                <dd className="mt-1.5 text-sm">{project.timeline}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-muted/80">Team</dt>
                <dd className="mt-1.5 text-sm">{project.team}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-muted/80">Year</dt>
                <dd className="mt-1.5 text-sm">{project.year}</dd>
              </div>
            </dl>
          </header>

          <div className="mt-8 overflow-hidden rounded-2xl bg-line">
            <div className="relative aspect-[16/9]">
              <img
                src={project.cover}
                alt={`${project.title} project preview`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-muted">
            <span>
              {project.role} — {project.year}
            </span>
            <span>Fig. 01</span>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[0.3fr_0.7fr] lg:gap-16">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="space-y-7">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted/80">Links</p>
                  <ul className="mt-3 space-y-2.5">
                    <li>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="link-line text-sm font-medium"
                      >
                        Live site ↗
                      </a>
                    </li>
                    <li>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="link-line text-sm font-medium"
                      >
                        Source code ↗
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted/80">Stack</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            <div className="max-w-2xl space-y-12">
              <section>
                <h2 className="display text-2xl sm:text-3xl">The problem</h2>
                <p className="mt-4 text-[15px] leading-7 text-muted">{project.context}</p>
              </section>

              <section>
                <h2 className="display text-2xl sm:text-3xl">The approach</h2>
                <ol className="mt-4 border-b border-line">
                  {project.approach.map((step, stepIndex) => (
                    <li key={step.title} className="flex gap-5 border-t border-line py-6">
                      <span className="pt-1 text-[11px] text-muted">0{stepIndex + 1}</span>
                      <div>
                        <h3 className="font-display text-lg font-medium tracking-[-0.01em]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h2 className="display text-2xl sm:text-3xl">The outcome</h2>
                <p className="mt-4 text-[15px] leading-7 text-muted">{project.outcome}</p>
                <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="bg-paper p-5">
                      <p className="font-display text-xl font-medium tracking-[-0.02em]">
                        {metric.value}
                      </p>
                      <p className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-muted">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <blockquote className="border-l-2 border-accent pl-5">
                <p className="font-display text-xl leading-snug tracking-[-0.01em]">
                  “{project.quote.text}”
                </p>
                <footer className="mt-3 text-xs text-muted">
                  {project.quote.name}, {project.quote.role}
                </footer>
              </blockquote>
            </div>
          </div>

          <div className="mt-16 border-t border-line pt-8">
            <p className="eyebrow">Next project</p>
            <Link
              to={`/work/${nextProject.slug}`}
              className="group mt-4 flex items-center justify-between gap-6"
            >
              <div>
                <h2 className="display text-3xl transition-colors group-hover:text-accent sm:text-4xl">
                  {nextProject.title}
                </h2>
                <p className="mt-2 text-sm text-muted">{nextProject.tags.join(' · ')}</p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}

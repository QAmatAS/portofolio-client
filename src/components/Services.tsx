import { content } from '../data/content'

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-line">
      <div className="shell py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">What I do</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">
            End-to-end product work: strategy, interface, and the code that ships it.
          </p>
        </div>

        <div className="mt-10 grid border-t border-line sm:grid-cols-3">
          {content.services.map((service, index) => (
            <div
              key={service.title}
              data-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
              className="border-b border-line py-8 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0"
            >
              <span className="text-[10px] uppercase tracking-[0.24em] text-muted">0{index + 1}</span>
              <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

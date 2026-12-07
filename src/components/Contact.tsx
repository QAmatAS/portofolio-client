import { useState, type FormEvent } from 'react'
import { content } from '../data/content'

type Status = 'idle' | 'sending' | 'success' | 'error'

const apiBase = import.meta.env.VITE_API_URL ?? ''

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setStatus('sending')
    setError('')

    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name') ?? ''),
          email: String(data.get('email') ?? ''),
          message: String(data.get('message') ?? ''),
          website: String(data.get('website') ?? ''),
        }),
      })
      const body = (await response.json().catch(() => null)) as { error?: string } | null

      if (!response.ok) {
        throw new Error(body?.error ?? 'Something went wrong. Please try again.')
      }

      form.reset()
      setStatus('success')
    } catch (submitError) {
      setStatus('error')
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Something went wrong. Please try again.',
      )
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line">
      <div className="shell grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">{content.contact.title}</h2>
          <p className="mt-6 max-w-sm text-[15px] leading-7 text-muted">{content.contact.body}</p>

          <a
            href={`mailto:${content.email}`}
            className="mt-8 inline-block border-b border-ink/25 pb-1 font-display text-xl font-medium transition-colors hover:border-accent hover:text-accent sm:text-2xl"
          >
            {content.email}
          </a>

          <div className="mt-10 border-t border-line pt-5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Elsewhere</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {content.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line text-sm text-muted transition-colors hover:text-ink"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">{content.location}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6" data-reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="text-[10px] uppercase tracking-[0.22em] text-muted"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                maxLength={80}
                autoComplete="name"
                placeholder="Jane Doe"
                className="field mt-1"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-[10px] uppercase tracking-[0.22em] text-muted"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
                placeholder="jane@example.com"
                className="field mt-1"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <label
              htmlFor="message"
              className="text-[10px] uppercase tracking-[0.22em] text-muted"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={4000}
              rows={6}
              placeholder="Tell me a little about your project, timeline, and what success looks like…"
              className="field mt-1 min-h-40 flex-1 resize-none leading-relaxed"
            />
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                <path
                  d="M2.5 8h11M9.5 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <p className="text-xs text-muted/80">Usually a reply within 24–48 hours.</p>
          </div>

          <div aria-live="polite">
            {status === 'success' && (
              <p className="border border-accent/20 bg-accent-soft px-4 py-3 text-sm text-ink">
                Thanks — your message is on its way. I’ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

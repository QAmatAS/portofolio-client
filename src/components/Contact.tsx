import { useState, type FormEvent } from 'react'
import { content } from '../data/content'

type Status = 'idle' | 'sending' | 'success' | 'error'

// Empty by default: the dev proxy and the production Express server both
// serve the API from the same origin. Set VITE_API_URL to call a separate API host.
const apiBase = import.meta.env.VITE_API_URL ?? ''

const inputClass =
  'w-full rounded-xl border border-line bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/45 transition-colors focus:border-sky-wash focus:bg-white focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-sky-wash/40'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
      website: String(data.get('website') ?? ''),
    }

    setStatus('sending')
    setError('')

    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
    <section id="contact" className="scroll-mt-24 py-4 sm:py-6">
      <div className="shell grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="bento tile-sky flex flex-col p-7 sm:p-9 lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h2 className="h2 mt-3">{content.contact.title}</h2>
          <p className="mt-4 max-w-sm text-[15px] leading-7 text-ink-soft">
            {content.contact.body}
          </p>

          <a
            href={`mailto:${content.email}`}
            className="link-underline mt-7 w-max font-display text-xl font-medium text-ink"
          >
            {content.email}
          </a>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/80 bg-white/50 p-3.5">
              <p className="text-[9px] uppercase tracking-[0.22em] text-ink-soft/70">Response</p>
              <p className="mt-1.5 text-xs font-medium text-ink">Within 24–48h</p>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/50 p-3.5">
              <p className="text-[9px] uppercase tracking-[0.22em] text-ink-soft/70">Base</p>
              <p className="mt-1.5 text-xs font-medium text-ink">{content.location}</p>
            </div>
          </div>

          <div className="mt-auto pt-8">
            <p className="text-[9px] uppercase tracking-[0.26em] text-ink-soft/70">Elsewhere</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {content.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-lg border border-white/80 bg-white/50 px-3 py-1.5 text-xs text-ink-soft transition-colors hover:text-ink"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bento p-7 sm:p-9 lg:col-span-7">
          <form onSubmit={handleSubmit} className="flex h-full flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium text-ink-soft"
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
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium text-ink-soft"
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
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col">
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-medium text-ink-soft"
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
                className={`${inputClass} min-h-40 flex-1 resize-none leading-relaxed`}
              />
            </div>

            {/* Honeypot: real people never see or fill this. */}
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
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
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
              <p className="text-xs text-ink-soft/70">I usually reply within a day or two.</p>
            </div>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="rounded-xl border border-sky-wash/70 bg-sky-mist/70 px-4 py-3 text-sm text-ink">
                  Thanks — your message is on its way. I’ll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p
                  role="alert"
                  className="rounded-xl border border-pink-wash/80 bg-pink-mist/80 px-4 py-3 text-sm text-ink"
                >
                  {error}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

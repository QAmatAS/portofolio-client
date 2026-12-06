import { content } from '../data/content'

export function Footer() {
  return (
    <footer className="mt-8 border-t border-white/70 py-10">
      <div className="shell flex flex-col items-center justify-between gap-4 text-xs text-ink-soft sm:flex-row">
        <p>
          © {new Date().getFullYear()} {content.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">Built with React, Tailwind & a little watercolor.</span>
          <a
            href="#top"
            className="link-underline inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            Back to top
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
              <path
                d="M8 13V3M4 7l4-4 4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

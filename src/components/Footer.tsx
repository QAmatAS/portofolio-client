import { content } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col items-start justify-between gap-4 py-7 text-xs text-muted sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {content.name}. Independent practice.
        </p>
        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">{content.location}</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="link-line transition-colors hover:text-ink"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

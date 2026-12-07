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
          <a href="#top" className="link-line transition-colors hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

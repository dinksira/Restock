import { site } from "../../lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img src="/restock-icon.svg" alt="" className="h-7 w-7" />
          <p className="text-sm text-muted">
            <span className="font-heading font-semibold text-ink">Restock</span>
            , a portfolio project by {site.author}.
          </p>
        </div>

        <nav
          className="flex items-center gap-6 text-sm text-muted"
          aria-label="Footer"
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

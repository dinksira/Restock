import { reorderSample } from "../../lib/site";

export function ReorderCard() {
  return (
    <div className="rounded-card border border-border bg-surface p-5 shadow-[0_24px_70px_-30px_rgba(20,61,58,0.4)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-base font-semibold text-ink">
          Reorder suggestions
        </h2>
        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-warning">
          Sample data
        </span>
      </div>

      <ul className="mt-4 divide-y divide-border">
        {reorderSample.map((item) => (
          <li
            key={item.product}
            className="flex items-center justify-between gap-4 py-3.5 first:pt-1"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">
                {item.product}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {item.left} left, sells about {item.perDay} a day
              </p>
            </div>

            {item.suggestion === "enough" ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-control bg-mint px-3 py-1.5 text-xs font-semibold text-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-success"
                  aria-hidden="true"
                />
                Enough
              </span>
            ) : (
              <span className="shrink-0 rounded-control bg-accent px-3 py-1.5 text-xs font-semibold tabular-nums text-primary">
                Order {item.suggestion}
              </span>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-4 border-t border-border pt-4 text-xs text-muted">
        Based on recent sales and supplier delivery time.
      </p>
    </div>
  );
}

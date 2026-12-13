import { ButtonLink } from "../../components/ui/Button";
import { ReorderCard } from "./ReorderCard";
import { site } from "../../lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-mint opacity-70 blur-3xl" />
        <div className="absolute -left-24 top-40 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-xs font-medium text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Inventory &middot; Purchasing &middot; Sales
          </span>

          <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Know what to{" "}
            <span className="relative inline-block">
              reorder
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-accent/70"
              />
            </span>{" "}
            before the shelf is empty.
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-muted sm:text-lg">
            Restock keeps stock, purchases and sales in one place for small
            wholesale and retail shops.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.demoHref} variant="primary">
              View live demo
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="secondary">
              See how it works
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </ButtonLink>
          </div>
        </div>

        <div className="lg:pl-4">
          <ReorderCard />
        </div>
      </div>
    </section>
  );
}

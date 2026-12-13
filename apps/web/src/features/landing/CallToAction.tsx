import { site } from "../../lib/site";
import { ButtonLink } from "../../components/ui/Button";

export function CallToAction() {
  return (
    <section
      id="try-demo"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-card bg-primary px-6 py-12 sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-mint/10 blur-2xl"
        />

        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Try it with sample data
            </h2>
            <p className="mt-3 text-base leading-7 text-white/75">
              Explore a demo shop and follow one product from delivery to sale.
            </p>
          </div>
          <ButtonLink href={site.demoHref} variant="accent" className="shrink-0">
            View live demo
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

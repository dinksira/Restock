import type { ReactElement } from "react";
import { features, type FeatureIcon } from "../../lib/site";

const icons: Record<FeatureIcon, ReactElement> = {
  spark: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />
    </svg>
  ),
  timeline: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M3 12h18" />
      <circle cx="8" cy="12" r="2.25" />
      <circle cx="16" cy="12" r="2.25" />
    </svg>
  ),
  shield: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};

export function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="max-w-2xl">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Stock you can explain
        </h2>
        <p className="mt-3 text-base leading-7 text-muted">
          Every quantity has a history, a reason and a next step, so you always
          know where the stock went.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-card border border-border bg-surface p-6 transition-shadow hover:shadow-[0_18px_50px_-30px_rgba(20,61,58,0.5)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-control bg-mint text-ink">
              {icons[feature.icon]}
            </div>
            <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
              {feature.title}
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">
              {feature.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

import { steps } from "../../lib/site";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Three steps from delivery to the shelf, with every change recorded.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.n}
              className="rounded-card border border-border bg-canvas p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-heading text-sm font-semibold text-white">
                {step.n}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";

type ComingSoonProps = {
  title: string;
};

export function ComingSoon({ title }: ComingSoonProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <img src="/restock-icon.svg" alt="" className="h-16 w-16" />
      <h1 className="mt-6 font-heading text-2xl font-bold text-ink">{title}</h1>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
        This screen is part of the next release. The landing page is ready to
        explore.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-control bg-primary px-5 text-sm font-medium text-white hover:bg-primary-hover"
      >
        Back to home
      </Link>
    </div>
  );
}

import Link from "next/link";

interface PageCTAProps {
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function PageCTA({
  heading,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: PageCTAProps) {
  return (
    <section className="py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-2xl bg-white border border-stone-200 p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="text-left max-w-2xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-stone-900 mb-2 hyphens-auto">
                {heading}
              </h2>
              <p className="text-stone-600 text-base leading-relaxed max-w-measure text-pretty">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <Link
                href={primaryHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-700 text-white font-semibold rounded-full hover:bg-emerald-800 active:translate-y-px focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors duration-200 text-base"
              >
                {primaryLabel}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="text-sm md:text-base font-medium text-stone-700 hover:text-emerald-700 underline underline-offset-4 transition-colors duration-200"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  const terms = ["moq", "fcl", "incoterms", "payment", "samples"] as const;

  return (
    <section className="relative min-h-[85dvh] flex items-center bg-stone-100 px-4 sm:px-6 pt-24 pb-16 lg:pt-28 lg:pb-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Text Content */}
          <div className="lg:col-span-7 text-left">
            <p className="text-sm font-medium text-stone-600 mb-4 animate-fade-up">
              {t("badge")}
            </p>

            <h1 className="font-display text-4xl md:text-6xl font-bold mb-5 text-stone-900 animate-fade-up stagger-1 text-balance hyphens-auto">
              {t("title")}
              <br />
              <span className="text-emerald-700">{t("titleHighlight")}</span>
            </h1>

            <p className="text-lg md:text-xl text-stone-600 max-w-xl mb-8 leading-relaxed animate-fade-up stagger-2 text-pretty">
              {t("subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center animate-fade-up stagger-3">
              <a
                href="#contact"
                className="px-7 py-3.5 bg-emerald-700 text-white font-semibold rounded-full shadow-sm hover:bg-emerald-800 active:translate-y-px focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors duration-200 text-center text-base"
              >
                {t("ctaQuote")}
              </a>
              <a
                href="#products"
                className="px-7 py-3.5 bg-white text-stone-900 font-semibold rounded-full border border-stone-300 hover:bg-stone-50 active:translate-y-px focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors duration-200 text-center text-base"
              >
                {t("ctaProducts")}
              </a>
            </div>
          </div>

          {/* Right: Blended & Faded Product Photo */}
          <div className="hidden lg:block lg:col-span-5 animate-fade-up stagger-2">
            <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden [mask-image:radial-gradient(ellipse_48%_46%_at_52%_50%,black_45%,transparent_98%)]">
              <Image
                src="/products/mace.webp"
                alt={t("imageAlt")}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover mix-blend-multiply opacity-85"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-stone-100/50 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Trade terms */}
        <dl className="mt-12 pt-8 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5 animate-fade-up stagger-4">
          {terms.map((key) => (
            <div key={key} className="flex flex-col-reverse items-start">
              <dt className="text-sm text-stone-600 mt-1">{t(`terms.${key}.label`)}</dt>
              <dd className="font-mono text-base md:text-lg font-semibold text-emerald-700 tabular-nums">
                {t(`terms.${key}.value`)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function About() {
  const t = useTranslations("about");
  const tVision = useTranslations("visionMission");
  const sectionRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef, 0.1);

  const values = [
    {
      title: t("value1.title"),
      description: t("value1.description"),
    },
    {
      title: t("value2.title"),
      description: t("value2.description"),
    },
    {
      title: t("value3.title"),
      description: t("value3.description"),
    },
    {
      title: t("value4.title"),
      description: t("value4.description"),
    },
  ];

  const badges = [t("sustainableSourcing"), t("fairTrade"), t("qualityAssured")];

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-28 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Content & Vision/Mission */}
          <div className="reveal-on-scroll text-left">
            <p className="text-sm font-medium text-stone-500 mb-3">
              02 — {t("badge")}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-5 text-stone-900 text-balance hyphens-auto">
              {t("title")}
            </h2>
            <p className="text-lg text-stone-600 mb-4 leading-relaxed text-pretty">
              {t("intro1")}
            </p>
            <p className="text-base text-stone-600 mb-6 leading-relaxed text-pretty">
              {t("intro2")}
            </p>

            <blockquote className="mb-6 px-5 py-4 border border-emerald-200 bg-emerald-50/70 rounded-xl">
              <p className="text-base md:text-lg font-medium text-emerald-900 italic leading-relaxed">
                &ldquo;{t("quote")}&rdquo;
              </p>
            </blockquote>

            {/* Vision & Mission */}
            <dl className="grid sm:grid-cols-2 gap-6 py-6 my-6 border-y border-stone-200">
              <div>
                <dt className="text-sm font-semibold text-stone-900 mb-1.5">
                  {tVision("visionTitle")}
                </dt>
                <dd className="text-sm text-stone-600 leading-relaxed text-pretty">
                  {tVision("vision")}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-stone-900 mb-1.5">
                  {tVision("missionTitle")}
                </dt>
                <dd className="text-sm text-stone-600 leading-relaxed text-pretty">
                  {tVision("mission")}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-stone-700">
              {badges.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          </div>

          {/* Right: Numbered Values List */}
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {values.map((value, index) => (
              <div
                key={index}
                className="reveal-on-scroll py-6 flex gap-5 items-start"
              >
                <span className="text-sm font-mono font-semibold text-emerald-700 tabular-nums pt-0.5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-bold mb-1.5 text-stone-900">
                    {value.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed text-pretty">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

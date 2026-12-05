"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface ContactProduct {
  slug: string;
  name: string;
  category: string;
}

export default function Contact({ products }: { products: ContactProduct[] }) {
  const t = useTranslations("contact");
  const tCategories = useTranslations("categories");
  const locale = useLocale();
  const tNav = useTranslations("navigation");
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [selectedProduct, setSelectedProduct] = useState("");

  const waHref = locale === "de" ? "https://wa.me/628123666994" : "https://wa.me/6281331261210";

  const productsByCategory = [...new Set(products.map((p) => p.category))]
    .sort()
    .map((category) => ({
      category,
      items: products.filter((p) => p.category === category).sort((a, b) => a.name.localeCompare(b.name)),
    }));

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    const match = products.find((p) => p.slug === slug);
    if (match) queueMicrotask(() => setSelectedProduct(match.name));
  }, [products]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    e.preventDefault();
    setFormStatus("submitting");

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        setFormStatus("error");
        return;
      }

      setFormStatus("success");
      setSelectedProduct("");
      form.reset();
    } catch {
      setFormStatus("error");
    }
  };

  useScrollReveal(sectionRef, 0.1);

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 px-4 sm:px-6 bg-stone-100">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-left mb-12 md:mb-16 reveal-on-scroll">
          <p className="text-sm font-medium text-stone-600 mb-3">
            03 — {t("badge")}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-stone-900 text-balance hyphens-auto">
            {t("title")}
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl text-pretty">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 md:gap-8">
          {/* Contact Form */}
          <div className="md:col-span-3 reveal-on-scroll">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-200">
              <form onSubmit={handleSubmit} className="space-y-4">
                {(formStatus === "success" || formStatus === "error") && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`p-4 rounded-xl text-sm font-medium ${
                      formStatus === "success"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {formStatus === "success"
                      ? t("form.success")
                      : t.rich("form.error", {
                          email: (c) => (
                            <a href="mailto:exports@indotropicalagriculture.com" className="underline">
                              {c}
                            </a>
                          ),
                          whatsapp: (c) => (
                            <a href={waHref} className="underline">
                              {c}
                            </a>
                          ),
                        })}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1.5 text-stone-900">
                      {t("form.nameLabel")} {t("form.required")}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-[border-color,box-shadow] text-sm placeholder:text-stone-500"
                      placeholder={t("form.namePlaceholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1.5 text-stone-900">
                      {t("form.emailLabel")} {t("form.required")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-[border-color,box-shadow] text-sm placeholder:text-stone-500"
                      placeholder={t("form.emailPlaceholder")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-1.5 text-stone-900">
                    {t("form.companyLabel")}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    autoComplete="organization"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-[border-color,box-shadow] text-sm placeholder:text-stone-500"
                    placeholder={t("form.companyPlaceholder")}
                  />
                </div>

                <div>
                  <label htmlFor="product" className="block text-sm font-medium mb-1.5 text-stone-900">
                    {t("form.productLabel")} {t("form.required")}
                  </label>
                  <div className="relative">
                  <select
                    id="product"
                    name="product"
                    required
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className={`w-full px-4 pr-10 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none transition-[border-color,box-shadow] text-sm cursor-pointer box-border leading-tight ${selectedProduct ? "text-stone-900" : "text-stone-500"}`}
                  >
                    <option value="">{t("form.productPlaceholder")}</option>
                    {productsByCategory.map(({ category, items }) => (
                      <optgroup key={category} label={tCategories(`${category.toLowerCase()}.name`)}>
                        {items.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Other">{t("form.other")}</option>
                  </select>
                  <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium mb-1.5 text-stone-900">
                      {t("form.quantityLabel")}
                    </label>
                    <input
                      type="text"
                      id="quantity"
                      name="quantity"
                      inputMode="decimal"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-[border-color,box-shadow] text-sm placeholder:text-stone-500"
                      placeholder={t("form.quantityPlaceholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="port" className="block text-sm font-medium mb-1.5 text-stone-900">
                      {t("form.portLabel")}
                    </label>
                    <input
                      type="text"
                      id="port"
                      name="port"
                      autoComplete="off"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-[border-color,box-shadow] text-sm placeholder:text-stone-500"
                      placeholder={t("form.portPlaceholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="incoterm" className="block text-sm font-medium mb-1.5 text-stone-900">
                      {t("form.incotermLabel")}
                    </label>
                    <div className="relative">
                      <select
                        id="incoterm"
                        name="incoterm"
                        defaultValue=""
                        className="w-full px-4 pr-10 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none transition-[border-color,box-shadow] text-sm cursor-pointer box-border leading-tight text-stone-900"
                      >
                        <option value="">{t("form.incotermUnsure")}</option>
                        <option value="FOB">FOB</option>
                        <option value="CIF">CIF</option>
                      </select>
                      <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-3 min-h-11 cursor-pointer text-sm text-stone-700">
                  <input type="checkbox" name="sample" value="yes" className="size-5 accent-emerald-700" />
                  {t("form.sampleLabel")}
                </label>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1.5 text-stone-900">
                    {t("form.messageLabel")} {t("form.required")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-[border-color,box-shadow] resize-none text-sm placeholder:text-stone-500"
                    placeholder={t("form.messagePlaceholder")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  aria-disabled={formStatus === "submitting"}
                  className="w-full px-6 py-3.5 bg-emerald-700 text-white font-semibold rounded-full shadow-sm hover:bg-emerald-800 active:translate-y-px focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 text-base"
                >
                  {formStatus === "submitting" ? t("form.sending") : t("form.send")}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 space-y-4">
            {/* Department */}
            <div className="reveal-on-scroll bg-white p-5 rounded-2xl shadow-sm border border-stone-200">
              <h3 className="text-base font-bold mb-1 text-stone-900">
                {tNav("brand")}
              </h3>
              <p className="text-stone-600 text-sm">
                {t("info.department")}
              </p>
            </div>

            {/* Direct Contact */}
            <div className="reveal-on-scroll bg-white p-5 rounded-2xl shadow-sm border border-stone-200">
              <h3 className="text-base md:text-lg font-bold mb-3 flex items-center gap-2 text-stone-900">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {t("info.exportSales")}
              </h3>
              <div className="space-y-4 text-stone-600">
                <div>
                  <p className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:+6281331261210" className="inline-flex items-center min-h-11 text-sm font-medium hover:text-emerald-700">+62813 3126 1210</a>
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200">
                  <p className="text-sm font-semibold mb-2 text-stone-900">{t("info.whatsapp")}</p>
                  <div className="space-y-1">
                    <p className="flex items-center gap-2 text-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                      <a href="https://wa.me/6281331261210" className="inline-flex items-center gap-1 min-h-11 hover:text-emerald-700 transition-colors">
                        +62813 3126 1210 <span className="text-stone-500">{t("info.english")}</span>
                      </a>
                    </p>
                    <p className="flex items-center gap-2 text-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                      <a href="https://wa.me/628123666994" className="inline-flex items-center gap-1 min-h-11 hover:text-emerald-700 transition-colors">
                        +62812 3666 994 <span className="text-stone-500">{t("info.german")}</span>
                      </a>
                    </p>
                  </div>
                </div>

                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:exports@indotropicalagriculture.com" className="inline-flex items-center min-h-11 text-sm hover:text-emerald-700 transition-colors">
                    exports@indotropicalagriculture.com
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Response */}
            <div className="reveal-on-scroll bg-emerald-50 p-5 rounded-2xl border border-emerald-200">
              <h3 className="text-base md:text-lg font-bold mb-2 text-emerald-800">{t("info.quickResponse")}</h3>
              <p className="text-stone-700 text-sm">
                {t("info.quickResponseText")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

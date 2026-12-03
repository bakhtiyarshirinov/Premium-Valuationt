"use client";

import { useLocale } from "@/components/locale-provider";

export function Process() {
  const { t } = useLocale();

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl lg:text-5xl">
            {t.process.title}
          </h2>
          <p className="mt-4 text-muted text-base md:text-lg">{t.process.subtitle}</p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
          <div className="hidden md:block absolute top-7 left-0 right-0 h-px bg-navy/10" />

          {t.process.steps.map((step, i) => (
            <div key={step.title} className="relative text-left">
              <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-navy-deep text-gold font-display font-bold text-xl mb-5 md:mb-6">
                {i + 1}
              </div>
              <h3 className="font-display text-lg font-semibold text-navy mb-2">{step.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
              <span className="inline-block mt-3 text-xs font-semibold text-gold">
                {step.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

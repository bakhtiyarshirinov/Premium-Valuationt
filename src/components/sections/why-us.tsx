"use client";

import { useLocale } from "@/components/locale-provider";

export function WhyUs() {
  const { t } = useLocale();

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl lg:text-5xl">
            {t.whyUs.title}
          </h2>
          <p className="mt-4 text-muted text-base md:text-lg">{t.whyUs.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {t.whyUs.items.map((item) => (
            <div key={item.title} className="border-l-2 border-gold pl-5">
              <h3 className="font-display font-semibold text-navy mb-1.5">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

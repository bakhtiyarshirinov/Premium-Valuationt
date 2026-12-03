"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { useLocale } from "@/components/locale-provider";

export function AboutPage() {
  const { t } = useLocale();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title={t.pages.about.heroTitle} subtitle={t.pages.about.heroSubtitle} />

        <section className="py-24 md:py-28 bg-white">
          <div className="container max-w-3xl text-center">
            <p className="text-muted text-base md:text-lg leading-relaxed">
              {t.about.paragraph}
            </p>
          </div>
        </section>

        <section className="py-20 bg-offwhite">
          <div className="container grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-navy/5">
              <h2 className="font-display text-2xl font-bold text-navy mb-4">
                {t.pages.about.missionTitle}
              </h2>
              <p className="text-muted leading-relaxed">{t.pages.about.mission}</p>
            </div>
            <div className="bg-navy-deep rounded-2xl p-8 md:p-10">
              <h2 className="font-display text-2xl font-bold text-gold mb-4">
                {t.pages.about.visionTitle}
              </h2>
              <p className="text-white/75 leading-relaxed">{t.pages.about.vision}</p>
            </div>
          </div>
        </section>

        <section className="py-24 md:py-28 bg-white">
          <div className="container">
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl max-w-2xl mb-14">
              {t.pages.about.valuesTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              {t.pages.about.values.map((v) => (
                <div key={v.title} className="border-l-2 border-gold pl-5">
                  <h3 className="font-display font-semibold text-navy mb-2">{v.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

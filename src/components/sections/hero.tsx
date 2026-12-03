"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";
import { companyInfo } from "@/lib/content";

export function Hero() {
  const { t } = useLocale();
  const whatsappHref = `https://wa.me/${companyInfo.whatsappNumber}`;

  return (
    <section className="relative min-h-screen flex items-center bg-navy-deep">
      {/* blueprint grid — the only motif, standing in for a surveyor's plan */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gold/25 hidden lg:block" style={{ left: "12%" }} />
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gold/25 hidden lg:block" style={{ left: "88%" }} />

      <div className="container relative pt-32 pb-24 grid lg:grid-cols-[1fr_auto] gap-12 items-end">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-white leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl max-w-3xl"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-white/75 text-lg md:text-xl max-w-xl leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Button asChild variant="gold" size="lg">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                {t.hero.ctaPrimary}
              </a>
            </Button>
            <Button asChild variant="outlineWhite" size="lg">
              <a href="#services">{t.hero.ctaSecondary}</a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="border-l border-gold/30 pl-6 shrink-0"
        >
          <p className="font-display text-5xl md:text-6xl font-bold text-gold leading-none">
            {t.stats[2].value}
            {t.stats[2].suffix}
          </p>
          <p className="mt-2 text-white/60 text-sm max-w-[10rem]">{t.stats[2].label}</p>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 text-xs">
        <span>{t.hero.scrollHint}</span>
        <ChevronDown size={18} />
      </div>
    </section>
  );
}

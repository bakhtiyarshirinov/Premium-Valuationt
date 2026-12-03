"use client";

import Link from "next/link";
import { ArrowLeft, Newspaper } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLocale } from "@/components/locale-provider";
import { formatDate } from "@/lib/format-date";
import { postToArticle, type DbNewsPost } from "@/lib/news-store";

export function NewsDetailPage({ post }: { post: DbNewsPost }) {
  const { locale, t } = useLocale();
  const article = postToArticle(post, locale);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="relative bg-navy-deep pt-40 pb-20">
          <div className="container max-w-3xl">
            <span className="text-gold font-semibold text-sm">
              {formatDate(article.date, locale)}
            </span>
            <h1 className="font-display font-bold text-white text-3xl md:text-4xl lg:text-5xl mt-4">
              {article.title}
            </h1>
          </div>
        </section>

        <section className="py-20 md:py-24 bg-white">
          <div className="container max-w-3xl">
            <div className="h-56 md:h-72 rounded-2xl bg-navy-deep flex items-center justify-center mb-10">
              <Newspaper size={48} className="text-gold" />
            </div>

            <div className="space-y-5">
              {article.body.map((paragraph, i) => (
                <p key={i} className="text-muted leading-relaxed text-base md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <Link
              href="/xeberler"
              className="mt-10 inline-flex items-center gap-1.5 text-navy font-semibold hover:text-gold transition-colors"
            >
              <ArrowLeft size={18} />
              {t.newsSection.eyebrow}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNewsBySlug } from "@/lib/news-store";
import { NewsDetailPage } from "@/components/pages/news-detail-page";

export const dynamic = "force-dynamic"; // always fetch fresh from DB

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getNewsBySlug(params.slug);
  if (!post) return {};
  const url = `https://premiumqiymetlendirime.az/xeberler/${post.slug}`;
  return {
    title: post.titleRu, // default to RU; locale-aware title set client-side
    description: post.excerptRu,
    alternates: { canonical: url },
    openGraph: {
      title: post.titleRu,
      description: post.excerptRu,
      url,
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
  };
}

export default async function Page({ params }: { params: { slug: string } }) {
  const post = await getNewsBySlug(params.slug);
  if (!post) notFound();
  return <NewsDetailPage post={post} />;
}

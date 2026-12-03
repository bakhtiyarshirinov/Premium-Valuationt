import type { Metadata } from "next";
import { content } from "@/lib/content";
import { AboutPage } from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: content.az.pages.about.title,
  description: content.az.pages.about.description,
  alternates: { canonical: "https://premiumqiymetlendirime.az/haqqimizda" },
  openGraph: {
    title: content.az.pages.about.title,
    description: content.az.pages.about.description,
    url: "https://premiumqiymetlendirime.az/haqqimizda",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <AboutPage />;
}

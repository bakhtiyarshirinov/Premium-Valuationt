import type { Metadata } from "next";
import { content } from "@/lib/content";
import { ServicesPage } from "@/components/pages/services-page";

export const metadata: Metadata = {
  title: content.az.pages.services.title,
  description: content.az.pages.services.description,
  alternates: { canonical: "https://premiumqiymetlendirime.az/xidmetler" },
  openGraph: {
    title: content.az.pages.services.title,
    description: content.az.pages.services.description,
    url: "https://premiumqiymetlendirime.az/xidmetler",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: content.az.services.map((service, i) => ({
    "@type": "Service",
    position: i + 1,
    name: service.title,
    description: service.longDesc,
    provider: { "@type": "LocalBusiness", name: "Premium Qiymətləndirmə MMC" },
    areaServed: "AZ",
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <ServicesPage />
    </>
  );
}

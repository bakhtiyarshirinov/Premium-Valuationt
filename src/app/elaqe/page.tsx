import type { Metadata } from "next";
import { content } from "@/lib/content";
import { ContactPage } from "@/components/pages/contact-page";

export const metadata: Metadata = {
  title: content.az.pages.contact.title,
  description: content.az.pages.contact.description,
  alternates: { canonical: "https://premiumqiymetlendirime.az/elaqe" },
  openGraph: {
    title: content.az.pages.contact.title,
    description: content.az.pages.contact.description,
    url: "https://premiumqiymetlendirime.az/elaqe",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ContactPage />;
}

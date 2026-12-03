import type { Metadata } from "next";
import { EstimatePage } from "@/components/pages/estimate-page";

const title = "Əmlak Kalkulyatoru / Калькулятор недвижимости";
const description =
  "Əmlakınızın təxmini dəyərini onlayn hesablayın — rayon, sahə, vəziyyət və növ əsasında. Rəsmi qiymətləndirmə üçün mütəxəssislə əlaqə saxlayın.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://premiumqiymetlendirime.az/estimate" },
  openGraph: {
    title,
    description,
    url: "https://premiumqiymetlendirime.az/estimate",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <EstimatePage />;
}

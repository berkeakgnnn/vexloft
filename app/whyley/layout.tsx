import type { Metadata } from "next";
import { Lilita_One, Nunito } from "next/font/google";

const lilita = Lilita_One({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-lilita",
  display: "swap",
});
const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-nunito",
  display: "swap",
});

// Unlisted reference page: not indexed, not linked, not in the sitemap.
export const metadata: Metadata = {
  title: { absolute: "Whyley · karakterler ve kurallar" },
  description: "Whyley kanalı için karakter, kural ve görsel referansı.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/whyley" },
};

export default function WhyleyLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${lilita.variable} ${nunito.variable}`}>{children}</div>;
}

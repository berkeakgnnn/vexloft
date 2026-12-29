import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getActiveBusinesses } from "@/lib/api";
import type { PublicMenu } from "@/lib/api";

// While the menu API returns nothing the page is an empty shell, so keep it
// out of the index until there is real content to show.
export async function generateMetadata(): Promise<Metadata> {
  const base = pageMetadata(
    "QR Menü Projelerimiz",
    "Kafe, restoran ve barlar için hazırladığımız temalı, çok dilli dijital QR menüler. Canlı örnekleri inceleyin.",
    "/qr-projelerimiz",
  );
  const businesses = await getActiveBusinesses();
  return businesses.length > 0
    ? base
    : { ...base, robots: { index: false, follow: true } };
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

// Resolve hero images — prepend API_URL for /uploads/ paths
function resolveImage(path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${API_URL}${path}`;
}

// Map template names to a type description shown under the business name
function templateDescription(template: string): string {
  const map: Record<string, string> = {
    CAFE: "Kafe & Kahve",
    RESTAURANT: "Restoran",
    PUB: "Pub & Bar",
    BAR: "Bar",
    BISTRO: "Bistro",
  };
  return map[template.toUpperCase()] ?? template;
}

interface BusinessCardProps {
  business: PublicMenu;
}

function BusinessCard({ business }: BusinessCardProps): React.ReactElement {
  const { theme } = business;
  const heroImage = resolveImage(theme.heroImage);

  return (
    <Link href={`/qr-projelerimiz/${business.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: theme.primaryColor }}>
        {heroImage && (
          <Image
            src={heroImage}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
      </div>
      <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-tight tracking-[-0.015em] underline-offset-[6px] group-hover:underline">
        {business.name}
      </h2>
      <p className="mt-1 text-[1.0625rem] text-cream/70">{templateDescription(business.template)}</p>
    </Link>
  );
}

export default async function QrProjelerimizPage(): Promise<React.ReactElement> {
  const businesses = await getActiveBusinesses();

  return (
    <>
      <Navbar />
      <main className="min-h-[70svh] bg-night px-6 pb-24 pt-36 sm:px-10 lg:px-16 lg:pt-52">
        <h1 className="font-heading text-[clamp(2.9rem,8.4vw,7.5rem)] font-bold leading-[0.96] tracking-[-0.03em]">
          QR menüler
        </h1>
        <p className="mt-7 max-w-[34rem] text-pretty text-[1.3125rem] leading-[1.45] md:text-[1.5rem]">
          {businesses.length > 0
            ? "Kafe, restoran ve barlar için hazırladığımız menüler. Hepsi canlı, telefonunuzdan açabilirsiniz."
            : "Şu anda herkese açık bir örnek menü yok. İşletmeniz için bir örnek görmek isterseniz bize yazın."}
        </p>
        {businesses.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {businesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        )}
        <Link href="/iletisim" className="btn mt-14">
          Bize yazın
        </Link>
      </main>
      <Footer />
    </>
  );
}

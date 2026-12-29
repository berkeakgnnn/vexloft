import type { Metadata } from "next";
// Self-hosted fonts (bundled from node_modules): builds never depend on
// Google Fonts being reachable, and latin-ext covers ş, ğ, ı, İ.
import "@fontsource-variable/afacad-flux";
import "@fontsource-variable/sofia-sans";
import "./globals.css";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { Umami } from "@/components/analytics/umami";
import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";

const defaultTitle = `${SITE_NAME} | ${SITE_TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: defaultTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Mobil Uygulama Geliştirme",
    "Mobil Oyun Geliştirme",
    "Kısa Film",
    "3D Animasyon",
    "React Native",
    "Web Tasarım",
    "Web Sitesi",
    "E-Ticaret",
    "QR Menü",
    "CRM",
    "Admin Panel",
    "API Geliştirme",
    "Antalya Yazılım",
    "Antalya Yazılım Şirketi",
    "Vexloft",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

// Organization + WebSite structured data for search engines and AI crawlers.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo-512.png`,
      email: SITE_EMAIL,
      sameAs: SOCIAL_LINKS.map((link) => link.url),
      description: SITE_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antalya",
        addressCountry: "TR",
      },
      areaServed: "TR",
      knowsAbout: [
        "Mobil uygulama geliştirme",
        "Mobil oyun geliştirme",
        "Üç boyutlu kısa film",
        "Web tasarım ve geliştirme",
        "E-ticaret",
        "QR menü sistemleri",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "tr-TR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-night text-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <CookieConsent />
        <GoogleAnalytics />
        <Umami />
      </body>
    </html>
  );
}

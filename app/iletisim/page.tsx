import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/contact-section";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Bize yazın",
  "Web sitesi, mobil uygulama, mobil oyun ya da kısa film için bize yazın. Notunuzu okuyup e-postayla dönüyoruz.",
  "/iletisim",
);

export default function IletisimPage(): React.ReactElement {
  return (
    <>
      <Navbar />
      <main>
        <ContactSection heading="h1" />
      </main>
      <Footer />
    </>
  );
}

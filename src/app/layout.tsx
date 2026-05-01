import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import "@/fonts/line-awesome-1.3.0/css/line-awesome.css";
import "@/styles/index.scss";
import "rc-slider/assets/index.css";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import StickyMobileCta from "@/components/layout/StickyMobileCta";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import ClinicJsonLd from "@/components/seo/ClinicJsonLd";
import { CLINIC } from "@/data/clinic";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${CLINIC.name} — Trusted Family & Cosmetic Dentistry in ${CLINIC.city}`,
    template: `%s · ${CLINIC.name}`,
  },
  description: `Gentle, modern dental care for families in ${CLINIC.city}. Routine checkups, cosmetic dentistry, orthodontics, implants and pediatric care. Book your appointment online or call ${CLINIC.phoneDisplay}.`,
  metadataBase: new URL(CLINIC.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: `${CLINIC.name} — Trusted Family & Cosmetic Dentistry`,
    description: `Gentle, modern dental care in ${CLINIC.city}. Book online in under 60 seconds.`,
    url: CLINIC.siteUrl,
    siteName: CLINIC.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.className}>
      <body className="bg-neutral-50 text-base text-neutral-800 antialiased">
        <AnnouncementBar />
        <SiteHeader />
        <main id="main">{children}</main>
        <Footer />
        <StickyMobileCta />
        <WhatsAppFab />
        <ClinicJsonLd />
      </body>
    </html>
  );
}

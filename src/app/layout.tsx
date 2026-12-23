/**
 * Kok duzen bileseni
 * Tum sayfalar icin ortak HTML iskeleti, ust menu (Header) ve alt bolum (Footer) icerir.
 */

import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteKabugu from "@/components/layout/SiteKabugu";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/ui/CookieConsent";
import SessionProvider from "@/components/providers/SessionProvider";
import ServiceWorkerRegister from "@/components/pwa/ServiceWorkerRegister";

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Çetin Güngör - Manisa İnşaat Malzemecileri Derneği",
    default: "Çetin Güngör - Manisa İnşaat Malzemecileri Derneği",
  },
  description:
    "Manisa İnşaat Malzemecileri Derneği — sektörün sesi, üyelerin gücü. Haberler, etkinlikler ve üye hizmetleri için resmi web sitemizi ziyaret edin.",
  keywords: [
    "Manisa inşaat malzemeleri",
    "inşaat derneği",
    "Manisa dernek",
    "yapı malzemeleri",
    "Çetin Güngör",
  ],
  authors: [{ name: "Çetin Güngör" }],
  creator: "Çetin Güngör - Manisa İnşaat Malzemecileri Derneği",
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  themeColor: "#1a2744",
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg",
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Çetin Güngör - Manisa İnşaat Malzemecileri Derneği",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${dmSerifDisplay.variable} ${dmSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <SessionProvider>
          <SiteKabugu footer={<Footer />}>{children}</SiteKabugu>
          <CookieConsent />
          <ServiceWorkerRegister />
        </SessionProvider>
      </body>
    </html>
  );
}

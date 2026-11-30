import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { CartProvider } from "@/components/CartProvider";
import { ScrollController } from "@/components/ScrollEffects";
import { seo } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    default: seo.siteTitle,
    template: seo.titleTemplate || "%s — Dug Press",
  },
  description: seo.metaDescription,
  keywords: seo.keywords,
  openGraph: {
    title: seo.siteTitle,
    description: seo.metaDescription,
    images: seo.ogImage ? [seo.ogImage] : undefined,
  },
  robots: seo.robotsIndex ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MBZ8JZZK"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <CartProvider>
          <ScrollController />
          <Header />
          <main>{children}</main>
          <Newsletter />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

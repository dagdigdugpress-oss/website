import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { CartProvider } from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "Dug Press — Penerbit & Toko Buku Desain",
  description:
    "Dug Press adalah penerbit independen dan toko buku online yang berfokus pada desain dan budaya visual.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Newsletter />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

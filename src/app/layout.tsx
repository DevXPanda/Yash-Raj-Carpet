import type { Metadata } from "next";
import { Playfair_Display, Hanken_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "CarpetByYRC | The Art of Underfoot Softness",
    template: "%s | CarpetByYRC",
  },
  description:
    "Redefining luxury through sustainable, artisanal weaving from our Danish atelier. Hand-loomed rugs crafted with heritage techniques for modern living spaces.",
  keywords: [
    "luxury rugs",
    "artisan carpets",
    "Nordic design",
    "Scandinavian interiors",
    "hand-woven",
    "sustainable luxury",
    "Danish atelier",
    "wool rugs",
    "silk carpets",
  ],
  openGraph: {
    title: "CarpetByYRC | The Art of Underfoot Softness",
    description:
      "Redefining luxury through sustainable, artisanal weaving from our Danish atelier.",
    type: "website",
    locale: "en_US",
    siteName: "CarpetByYRC",
  },
};

import { CartProvider } from "@/context/CartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${hankenGrotesk.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {/* Grain Texture Overlay */}
        <div className="grain-texture" aria-hidden="true" />

        <CartProvider>
          {/* Navigation */}
          <Navbar />

          {/* Main Content */}
          <main>{children}</main>

          {/* Footer */}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

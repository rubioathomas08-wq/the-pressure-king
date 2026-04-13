import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Pressure King — Professional Pressure Washing in Murfreesboro, TN",
  description:
    "The Pressure King delivers top-rated pressure washing for homes and businesses in Murfreesboro, TN. House washing, driveways, decks, roofs, and commercial properties. 5-star rated with 59+ reviews.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Pressure King",
  description:
    "Professional pressure washing for homes and businesses in Murfreesboro, TN. House washing, driveways, decks, roofs, and commercial properties.",
  telephone: "+1-615-516-9933",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Murfreesboro",
    addressRegion: "TN",
    addressCountry: "US",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "59",
  },
  openingHours: "Mo-Sa 09:00-17:00",
  areaServed: {
    "@type": "City",
    name: "Murfreesboro",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body bg-dark-bg text-off-white antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

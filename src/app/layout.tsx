import type { Metadata } from "next";
import { Figtree, Marcellus } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { BUSINESS_INFO } from "@/data/site-data";
import "./globals.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_INFO.name} | Home Interiors & Modular Kitchens in Mulund, Mumbai`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description:
    "Over 25 years of residential and commercial interior design, modular kitchens, custom furniture, and turnkey execution in Mulund West, Thane, and Mumbai.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://suvidhainteriors.com"),
  openGraph: {
    title: `${BUSINESS_INFO.name} | Mulund West, Mumbai`,
    description:
      "Home interiors, modular kitchens, custom furniture, and turnkey projects. Rated 4.7/5 on Google.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${marcellus.variable} ${figtree.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}

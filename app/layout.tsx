import type { Metadata } from "next";
import { Poppins, Urbanist } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import MotionProvider from "@/components/MotionProvider";
import CursorSmoke from "@/components/CursorSmoke";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageTransition from "@/components/PageTransition";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Nexis Digital | Websites, Shopify & AI Automation Agency",
    template: "%s | Nexis Digital",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Nexis Digital | Websites, Shopify & AI Automation Agency",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Nexis Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexis Digital | Websites, Shopify & AI Automation Agency",
    description: siteConfig.description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${urbanist.variable}`}
    >
      <body className="min-h-screen bg-[#0F1410] text-[#FFFFFF] antialiased">
        <MotionProvider>
          <CursorSmoke />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";

export const metadata: Metadata = {
  metadataBase: new URL("https://ubandawaki.org"),
  title: {
    default: "URII | Building Resilient Communities Through Language",
    template: "%s | URII",
  },
  description:
    "URII partners with African communities to build orthographies and dictionaries for unwritten languages, and to turn language preservation into lasting change in education, livelihoods, health, and faith.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "URII | Building Resilient Communities Through Language",
    description:
      "Partnering with communities to build written language and drive sustainable, community-led development.",
    type: "website",
    url: "https://ubandawaki.org",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="grain" aria-hidden />
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header, TopBar } from "@/components/layout/header";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { JsonLd } from "@/components/json-ld";
import { RevealObserver } from "@/components/reveal-observer";
import { localBusinessSchema } from "@/lib/structured-data";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Good Company Pressure Washing | Rock Hill, SC",
    template: "%s | Good Company Pressure Washing",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "pressure washing Rock Hill SC",
    "pressure washing services Rock Hill",
    "house washing Rock Hill SC",
    "driveway cleaning Rock Hill",
    "concrete cleaning Rock Hill SC",
    "exterior cleaning Rock Hill",
    "residential pressure washing Rock Hill",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Good Company Pressure Washing | Rock Hill, SC",
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Good Company Pressure Washing | Rock Hill, SC",
    description: site.description,
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#1d74b1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-brand-600 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <RevealObserver />
        <JsonLd data={localBusinessSchema()} />
      </body>
    </html>
  );
}

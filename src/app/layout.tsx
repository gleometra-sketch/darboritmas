import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import PromoCapture from "@/components/PromoCapture";
import RegisterSW from "@/components/RegisterSW";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["500", "700"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
    verification: {
    other: {
      "msvalidate.01": "71152C42870B28F7624AC69D3A7E06B6",
    },
  },
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Darbų planavimas ir darbo laiko apskaita | DarboRitmas",
    template: "%s | DarboRitmas",
  },
  description: "Planuokite darbus objektuose, apskaitykite komandos darbo laiką ir valdykite medžiagų užsakymus vienoje programoje.",
  applicationName: "DarboRitmas",
  openGraph: {
    type: "website",
    locale: "lt_LT",
    url: "/",
    siteName: "DarboRitmas",
    title: "Darbų planavimas ir darbo laiko apskaita | DarboRitmas",
    description: "Planuokite darbus objektuose, apskaitykite komandos darbo laiką ir valdykite medžiagų užsakymus vienoje programoje.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Darbų planavimas ir darbo laiko apskaita | DarboRitmas",
    description: "Planuokite darbus objektuose, apskaitykite komandos darbo laiką ir valdykite medžiagų užsakymus vienoje programoje.",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "DarboRitmas", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B1B3F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lt" className={`${inter.variable} ${grotesk.variable}`}>
      <body className="min-h-dvh">
        {children}
        <RegisterSW />
        <PromoCapture />
      </body>
    </html>
  );
}

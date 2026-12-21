import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ogImage, siteName, siteUrl } from "@/lib/seo";
import { siteDescription } from "@/lib/site";
import "./globals.css";

const title = "Niko Samchuck | Goalkeeper";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Niko Samchuck",
  },
  description: siteDescription,
  applicationName: "nikosoccer",
  authors: [{ name: "Niko Samchuck" }],
  creator: "Niko Samchuck",
  keywords: [
    "Niko Samchuck",
    "goalkeeper",
    "Class of 2027",
    "Vancouver",
    "Sir Charles Tupper",
    "ICSF Columbus Roma",
    "soccer recruiting",
  ],
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: siteDescription,
    url: "/",
    siteName,
    locale: "en_CA",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

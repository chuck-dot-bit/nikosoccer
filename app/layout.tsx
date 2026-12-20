import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteDescription } from "@/lib/site";
import "./globals.css";

const title = "Niko Samchuck | Goalkeeper";

export const metadata: Metadata = {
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
  openGraph: {
    title,
    description: siteDescription,
    siteName: "nikosoccer",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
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
      <head>
        <meta property="og:image" content="/images/og.jpg" />
        <meta property="og:image:alt" content="Niko Samchuck, goalkeeper, Class of 2027" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:image" content="/images/og.jpg" />
        <meta name="twitter:image:alt" content="Niko Samchuck, goalkeeper, Class of 2027" />
        <link rel="image_src" href="/images/og.jpg" />
      </head>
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

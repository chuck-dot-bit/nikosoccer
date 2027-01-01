import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/RootDocument";
import { ogImage, siteDescription, siteName, siteUrl } from "@/lib/seo";

const title = "NikoDynamo | Gear, training, and sport";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · NikoDynamo",
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: "Steve Samchuck" }],
  creator: "Steve Samchuck",
  keywords: [
    "NikoDynamo",
    "goalkeeper gear",
    "football",
    "hockey",
    "NFL",
    "fantasy",
    "AleksDynamo",
    "The Sharp Keeper",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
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
  themeColor: "#07080a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}

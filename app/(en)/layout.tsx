import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/RootDocument";
import { ogImage, siteName, siteUrl } from "@/lib/seo";
import { siteDescription } from "@/lib/site";

const title = "Niko | Goalkeeper";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Niko",
  },
  description: siteDescription,
  applicationName: "nikosoccer",
  authors: [{ name: "Niko" }],
  creator: "Niko",
  keywords: [
    "Niko",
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

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}

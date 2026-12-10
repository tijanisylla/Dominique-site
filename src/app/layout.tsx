import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { config, absoluteUrl } from "@/lib/config";
import { site } from "@/content/site";
import { artworks, socialPreview } from "@/content/artworks";
import "./globals.css";

const hasGallery = config.isProduction && artworks.length > 0;
const description = site.descriptionBase + (hasGallery ? site.descriptionArt : "");
const ogImage = socialPreview ? absoluteUrl(socialPreview.src) : undefined;

export const metadata: Metadata = {
  title: site.title,
  description,
  ...(config.siteUrl
    ? { metadataBase: new URL(config.siteUrl), alternates: { canonical: config.siteUrl + "/" } }
    : {}),
  robots: config.isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  openGraph: {
    type: "profile",
    title: site.title,
    description,
    locale: "en_US",
    ...(config.siteUrl ? { url: config.siteUrl + "/" } : {}),
    ...(ogImage ? { images: [{ url: ogImage, alt: socialPreview!.alt }] } : {}),
  },
  twitter: {
    card: ogImage ? "summary_large_image" : "summary",
    title: site.title,
    description,
    ...(ogImage ? { images: [ogImage] } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#f6f2ec" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

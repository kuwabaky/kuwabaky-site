import type { Metadata, Viewport } from "next";

import { site } from "./site";

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    locale: site.locale,
    images: [{ ...site.cardImage, alt: site.name }],
  },
  twitter: {
    card: "summary",
    title: site.name,
    description: site.description,
    images: [site.cardImage.url],
  },
};

export const rootViewport: Viewport = {
  themeColor: site.themeColor,
};

/** トップだけに付ける。404 に canonical を付けないよう、layout には置かない。 */
export const homeMetadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...rootMetadata.openGraph, url: "/" },
};

export const notFoundMetadata: Metadata = {
  // noindex は Next.js が 404 に自動で付ける。
  title: "ページが見つかりません",
};

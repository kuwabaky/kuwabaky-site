import type { Metadata } from "next";

import { rootMetadata } from "@/shared/metadata";

import type { AppPage } from "./types";

export function appPageMetadata(page: AppPage): Metadata {
  const path = `/apps/${page.slug}/`;
  const description = page.summary;
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical: path },
    openGraph: { ...rootMetadata.openGraph, url: path, title: page.title, description },
    twitter: { ...rootMetadata.twitter, title: page.title, description },
  };
}

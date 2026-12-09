import type { ReactNode } from "react";

import { rootMetadata, rootViewport } from "@/shared/metadata";

import "./globals.css";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

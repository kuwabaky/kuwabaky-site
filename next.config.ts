import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages に置く静的なファイルだけを out/ に書き出す。
  output: "export",
  // canonical などの URL を https://kuwabaky.com/ の形にそろえる。
  trailingSlash: true,
  reactStrictMode: true,
  // Tailwind CSS v4 を Turbopack の loader で通す（Next.js 16.5 の手引きの既定の形）。
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default nextConfig;

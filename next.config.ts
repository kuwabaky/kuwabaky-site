import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages に置く静的なファイルだけを out/ に書き出す。
  output: "export",
  // canonical などの URL を https://kuwabaky.com/ の形にそろえる。
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;

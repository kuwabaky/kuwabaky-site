/** サイト全体で使う設定。メタデータ、JSON-LD、sitemap、robots が読む。 */
export const site = {
  url: "https://kuwabaky.com",
  name: "Kyohei Kuwabara",
  description:
    "Kyohei Kuwabara は、スマートフォンのアプリとゲームを作っているエンジニアです。Web の開発もお受けしています。",
  locale: "ja_JP",
  themeColor: "#ffffff",
  /** Open Graph と X のカードに出す画像（summary の形） */
  cardImage: { url: "/icons/apple-touch-icon.png", width: 180, height: 180 },
} as const;

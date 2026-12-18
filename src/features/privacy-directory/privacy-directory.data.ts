import type { PolicyEntry } from "./types";

export const policies: readonly PolicyEntry[] = [
  {
    name: "魚歴",
    label: "食べた魚と釣った魚を記録する図鑑",
    icon: "/icons/gyoreki.png",
    href: "/privacy/gyoreki/",
  },
  {
    name: "わくせいゲーム",
    icon: "/icons/wakusei.png",
    href: "/privacy/wakusei/",
    label: "Wakusei Game",
    labelLanguage: "en",
    englishHref: "/privacy/wakusei/en/",
  },
  {
    name: "ひとじ",
    icon: "/icons/hitoji.png",
    href: "/privacy/ichiji/",
    label: "Hitoji",
    labelLanguage: "en",
    englishHref: "/privacy/ichiji/en/",
  },
  {
    name: "まとめサイトブロッカー",
    icon: "/icons/matome.png",
    href: "/privacy/matome/",
    label: "まとめサイトに取られる時間を取り戻す",
    englishHref: "/privacy/matome/en/",
  },
  {
    name: "X（旧Twitter）のおすすめタブとトレンドを非表示",
    icon: "/icons/x-following-only.png",
    href: "/privacy/x-following-only/",
    label: "Hide For You and Trends on X (Twitter)",
    labelLanguage: "en",
    englishHref: "/privacy/x-following-only/en/",
  },
  {
    name: "その他の生活ツール",
    label: "電卓、買い物、料理、写真などのアプリ一覧",
    href: "/apps/privacy/",
  },
];

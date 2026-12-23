// main の index.html から台本で書き出した。アプリを足すときは、この並びに1行足す。

import type { App } from "./types";

export const apps: readonly App[] = [
  {
    name: "魚歴",
    description: "食べた魚と釣った魚を記録する図鑑",
    href: "https://apps.apple.com/jp/app/id6816183382",
    icon: "/icons/gyoreki.png",
  },
  {
    name: "わくせいゲーム",
    description: "惑星を進化させる合体パズル",
    href: "https://apps.apple.com/jp/app/id6817854214",
    icon: "/icons/wakusei.png",
  },
  {
    name: "ひとじ",
    description: "一年を漢字1字で表す診断",
    href: "https://apps.apple.com/jp/app/id6835277325",
    icon: "/icons/hitoji.png",
  },
  {
    name: "まとめサイトブロッカー",
    description: "まとめサイトに取られる時間を取り戻す",
    href: "https://apps.apple.com/jp/app/id6806220167",
    icon: "/icons/matome.png",
  },
  {
    name: "マヤ暦カレンダー",
    description: "今日のKINと紋章が分かる日記とカレンダー",
    href: "https://apps.apple.com/jp/app/id6842336546",
    icon: "/icons/maya.png",
  },
];

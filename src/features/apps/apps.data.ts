// main の index.html から台本で書き出した。アプリを足すときは、この並びに1行足す。

import type { App } from "./types";

export const apps: readonly App[] = [
  {
    name: "魚歴",
    description: "食べた魚と釣った魚を記録する図鑑",
    href: "/apps/gyoreki/",
    icon: "/icons/gyoreki.png",
  },
  {
    name: "わくせいゲーム",
    description: "惑星を進化させる合体パズル",
    href: "/apps/wakusei/",
    icon: "/icons/wakusei.png",
  },
  {
    name: "ひとじ",
    description: "一年を漢字1字で表す診断",
    href: "/apps/hitoji/",
    icon: "/icons/hitoji.png",
  },
  {
    name: "まとめサイトブロッカー",
    description: "まとめサイトに取られる時間を取り戻す",
    href: "/apps/matome-blocker/",
    icon: "/icons/matome.png",
  },
  {
    name: "マヤ暦カレンダー",
    description: "今日のKINと紋章が分かる日記とカレンダー",
    href: "/apps/maya/",
    icon: "/icons/maya.png",
  },
];

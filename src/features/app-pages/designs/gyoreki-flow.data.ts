import type { LevelId } from "./gyoreki-fish";

export type FlowCard = { id: string; name: string; level: Exclude<LevelId, "none"> };

/** 最初の画面で流れるカード。上の段から順に並べる。レベルは見本で、だれかの記録ではない。 */
export const flowLanes: readonly (readonly FlowCard[])[] = [
  [
    { id: "0018", name: "カツオ", level: "ate" },
    { id: "0003", name: "マアジ", level: "caught" },
    { id: "0040", name: "サンマ", level: "cooked" },
    { id: "0012", name: "マダイ", level: "cut" },
    { id: "0108", name: "スルメイカ", level: "ate" },
    { id: "0072", name: "ホウボウ", level: "cooked" },
    { id: "0015", name: "マイワシ", level: "cut" },
  ],
  [
    { id: "0048", name: "キンメダイ", level: "cooked" },
    { id: "0119", name: "クルマエビ", level: "ate" },
    { id: "0002", name: "ブリ", level: "cut" },
    { id: "0116", name: "マダコ", level: "cooked" },
    { id: "0070", name: "カサゴ", level: "caught" },
    { id: "0001", name: "クロマグロ", level: "ate" },
    { id: "0027", name: "ニジマス", level: "caught" },
  ],
  [
    { id: "0128", name: "ズワイガニ", level: "ate" },
    { id: "0100", name: "アユ", level: "caught" },
    { id: "0137", name: "ホタテガイ", level: "cooked" },
    { id: "0008", name: "マサバ", level: "cut" },
    { id: "0101", name: "ニホンウナギ", level: "ate" },
    { id: "0134", name: "アサリ", level: "caught" },
    { id: "0073", name: "カワハギ", level: "cut" },
  ],
];

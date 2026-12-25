import { yearTypes } from "./hitoji-types.ts";

/** app-pages.data.ts のほかに、見出しの字体で出す字。字体を小さくする台本（scripts/make-lp-fonts.mjs）が読む。 */
export const displayText: Readonly<Record<string, string>> = {
  gyoreki: "クロマグロ未経験食べた調理した捌いた獲った点種合計/＋",
  hitoji: yearTypes.map((type) => type.kanji).join("") + "春夏秋冬",
};

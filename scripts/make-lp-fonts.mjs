// 紹介ページ（/apps/<slug>/）の見出しの字体を、そのページで使う字だけにして public/lp/<slug>/font.woff2 に書き出す。
// 日本語の字体は全部入れると数 MB あるため。npm run dev と npm run build の前に毎回動くので、文を変えたあとに手で動かす必要はない。
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

import subsetFont from "subset-font";

import { appPages } from "../src/features/app-pages/app-pages.data.ts";
import { displayText } from "../src/features/app-pages/designs/display-text.ts";

const require = createRequire(import.meta.url);

const fonts = {
  gyoreki: "zen-maru-gothic/900Black/ZenMaruGothic_900Black.ttf",
  wakusei: "mochiy-pop-one/400Regular/MochiyPopOne_400Regular.ttf",
  hitoji: "yuji-boku/400Regular/YujiBoku_400Regular.ttf",
  "matome-blocker": "dela-gothic-one/400Regular/DelaGothicOne_400Regular.ttf",
  maya: "kaisei-tokumin/800ExtraBold/KaiseiTokumin_800ExtraBold.ttf",
  "hide-for-you": "zen-maru-gothic/900Black/ZenMaruGothic_900Black.ttf",
};

const strings = (value) =>
  typeof value === "string" ? [value] : value ? Object.values(value).flatMap(strings) : [];

for (const page of appPages) {
  const text = [
    page.name,
    ...strings([page.pitch, page.uses, page.features.map(({ title }) => title)]),
    displayText[page.slug] ?? "",
    "0123456789Q",
  ]
    .join("")
    // 筆の字体は 1 が 7 に見えるので、ひとじの数字は端末の明朝体で出す
    .replace(page.slug === "hitoji" ? /[0-9]/g : "", "");
  const ttf = await readFile(require.resolve(`@expo-google-fonts/${fonts[page.slug]}`));
  const woff2 = await subsetFont(ttf, [...new Set(text)].sort().join(""), {
    targetFormat: "woff2",
  });
  await mkdir(`public/lp/${page.slug}`, { recursive: true });
  await writeFile(`public/lp/${page.slug}/font.woff2`, woff2);
  console.log(`${page.slug}: ${Math.round(woff2.length / 1024)} KB`);
}

import type { ComponentType } from "react";

import type { AppPage } from "../types";
import { GyorekiDesign } from "./gyoreki";
import { HideForYouDesign } from "./hide-for-you";
import { HitojiDesign } from "./hitoji";
import { MatomeBlockerDesign } from "./matome-blocker";
import { MayaDesign } from "./maya";
import { WakuseiDesign } from "./wakusei";

type Design = {
  Page: ComponentType<{ page: AppPage }>;
  /** フッターの外枠のクラス。ページの終わりの色に合わせる */
  footer: string;
};

const whiteFooter =
  "[&_footer]:text-white [&_a:hover]:text-white [&_svg]:fill-white [&_svg]:opacity-90";

/** そのアプリの雰囲気に合わせたデザイン（画面の端まで使う）。ないアプリは共通のページで出す。 */
export const designs: Readonly<Record<string, Design>> = {
  gyoreki: { Page: GyorekiDesign, footer: `bg-gy-sea ${whiteFooter}` },
  wakusei: { Page: WakuseiDesign, footer: `bg-[#3b1673] ${whiteFooter}` },
  hitoji: { Page: HitojiDesign, footer: "bg-[#fdfaf3] [&_footer]:text-[#5d554b]" },
  "matome-blocker": { Page: MatomeBlockerDesign, footer: `bg-[#5c0737] ${whiteFooter}` },
  maya: { Page: MayaDesign, footer: "bg-[#f2a65f] [&_footer]:text-[#1f2b47]" },
  "hide-for-you": { Page: HideForYouDesign, footer: "bg-[#d9f7e8] [&_footer]:text-[#46534e]" },
};

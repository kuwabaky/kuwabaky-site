import type { ComponentType } from "react";

import type { AppPage } from "../types";
import { GyorekiDesign } from "./gyoreki";

/** そのアプリの雰囲気に合わせたデザイン（画面の端まで使う）。ないアプリは共通のページで出す。 */
export const designs: Readonly<Record<string, ComponentType<{ page: AppPage }>>> = {
  gyoreki: GyorekiDesign,
};

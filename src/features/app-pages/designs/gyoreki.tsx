import { PlainAppPage } from "../app-page";
import type { AppPage } from "../types";

/** 魚歴の紹介ページ。TODO: ここを docs/design/gyoreki-brief.md に従ってデザインする。 */
export function GyorekiDesign({ page }: { page: AppPage }) {
  return (
    <div className="mx-auto max-w-page px-6 pt-page-top">
      <PlainAppPage page={page} />
    </div>
  );
}

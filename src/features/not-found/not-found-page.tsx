import { Lead } from "@/shared/ui/lead";
import { LinkRows } from "@/shared/ui/link-rows";

const rows = [{ title: "トップへ戻る", label: "kuwabaky.com", href: "/" }] as const;

/** 404 の中身。トップと同じ部品で、一文とトップへの導線だけを置く。 */
export function NotFoundPage() {
  return (
    <main>
      <Lead lines={["ページが見つかりません。"]} />
      <LinkRows rows={rows} />
    </main>
  );
}

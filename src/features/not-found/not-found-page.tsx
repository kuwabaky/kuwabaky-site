import Link from "next/link";

import { GoArrow } from "@/shared/ui/go-arrow";

/** 404 の中身。トップと同じ部品の見た目で、一文とトップへの導線だけを置く。 */
export function NotFoundPage() {
  return (
    <main>
      <h1 className="lead">
        <span>ページが見つかりません。</span>
      </h1>
      <ul className="rows">
        <li>
          <Link href="/">
            <span className="name">トップへ戻る</span>
            <span className="desc">kuwabaky.com</span>
            <GoArrow />
          </Link>
        </li>
      </ul>
    </main>
  );
}

import { GoArrow } from "@/shared/ui/go-arrow";

export function SupportSection() {
  return (
    <section id="support" aria-labelledby="coffee" className="mb-16 scroll-mt-12 text-note">
      <h2
        id="coffee"
        className="flex flex-wrap items-center gap-x-3 border-b border-line pb-4 text-meta font-medium tracking-heading text-sub"
      >
        コーヒー1杯で開発を応援する
        <span lang="en" className="font-normal tracking-body">
          Buy me a coffee
        </span>
      </h2>
      <p className="mt-4 text-sub">
        チップは任意で、今後の開発と保守の支えになります。支援者限定の機能や優遇はありません。
        <span lang="en" className="block">
          Tips are optional and help fund development and maintenance. They come with no extra
          features or perks.
        </span>
      </p>
      <a
        href="https://note.com/kuwabaky/n/n2bb3d1ebb333"
        className="group flex items-center justify-between gap-4 py-4"
        rel="noreferrer"
      >
        <span className="flex flex-col leading-stack">
          <span className="group-hover:underline group-hover:underline-offset-5">
            note の記事末尾からチップを送る
          </span>
          <span lang="en" className="text-sub">
            Sign in to note and leave a tip at the end of the article.
          </span>
        </span>
        <GoArrow />
      </a>
      <p className="flex flex-wrap items-center gap-x-4 text-sub">
        <span>
          フォロー <span lang="en">/ Follow</span>
        </span>
        <a
          href="https://ko-fi.com/kuwabaky"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink"
        >
          Ko-fi
        </a>
        <a
          href="https://buymeacoffee.com/kuwabaky"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink"
        >
          Buy Me a Coffee
        </a>
      </p>
    </section>
  );
}

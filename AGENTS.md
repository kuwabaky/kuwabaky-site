# kuwabaky.com

公式サイト。Next.js（App Router）を静的に書き出し（`output: 'export'`）、GitHub Pages で配る。見た目は Tailwind CSS v4。クライアントコンポーネント（`"use client"`）は、下の shadcn/ui の部品のほかは使わない。

## 構成の決まり

機能ごとにフォルダを分ける。1つのフォルダを読めば、その機能を直せることを軸にする。

- `src/app/`: ルート、layout、404、sitemap、robots だけ。中身は持たず、機能を並べるだけにする。
- `src/features/<機能>/`: 機能ごとの部品、データ（`*.data.ts`）、型（`types.ts`）。今の機能は hero、apps、app-pages、extensions、tech-stack、contact、site-footer、not-found。
  - 外へ出す物は `index.ts` からだけ出す。外からは `@/features/<機能>` だけを import する。
  - 機能から別の機能を import しない。2つ以上で使う物は `src/shared/` に移す。
- `src/shared/`: 2つ以上の場所で使う物だけ（サイトの設定 `site.ts`、メタデータ、SNS のリンク `sns.ts`、共通の型、`ui/` の小さな部品）。shared から機能は import しない。
- 見た目は、各部品の `className` に Tailwind のユーティリティで書く。形と見た目を同じファイルに置く。
  - `src/app/globals.css` に置くのは、`@import "tailwindcss"`、`@theme`（色、文字の組み合わせ、よく使う大きさ）、body の土台と `::selection`、ユーティリティで書けない物だけ。
  - clamp などの長い値は、`@theme` に名前を付けて置き、部品では名前で使う（例: `pt-page-top`、`text-lead`）。
  - スマホの幅は `mobile:`（`max-width: 560px`）。`hover:` はタッチの端末でも効く形に直してある。
  - クラスの並びは Prettier（prettier-plugin-tailwindcss）がそろえる。`npm run format` で直す。
- 境界は ESLint（eslint-plugin-boundaries）が止める。`src/` の下に、上の3つのどこにも入らないファイルを置くのも止まる。

## 足す物ごとの置き場所

- 新しい機能: `src/features/<機能>/` に部品と `index.ts` を作り、`src/app/page.tsx` に並べる。
- 新しいアプリの紹介ページ（`/apps/<slug>/`）: `src/features/app-pages/app-pages.data.ts` に1件足す（ページ、title、構造化データ、sitemap に全部出る）。画面の画像は 480×1043 の WebP で `public/screens/` に置く。書く前に、アプリの AGENTS.md の「ストアの掲載で守ること」を読み、出さない語を入れない。料金と対応 OS は公開中のストアと同じにする。slug は公開後に変えない。
- アプリごとのデザイン: 紹介ページは、そのアプリの雰囲気に合わせてデザインする（本人、2026-12-23）。`src/features/app-pages/designs/<slug>.tsx` に置き、`designs/index.ts` に足す。文は `app-pages.data.ts` から読み、デザインの中に書き写さない。素材は `public/lp/<slug>/`。構成は `docs/design/lp-pattern.md` の型に沿い、最初の画面と「らしさの絵」はアプリごとに作る。
- 紹介ページの見出しの字体: `scripts/make-lp-fonts.mjs` の `fonts` に1行足す。そのページで使う字だけの小さなファイルが、`npm run dev` と `npm run build` の前に作られる（git には入れない）。データの外の字を見出しの字体で出すときは `designs/display-text.ts` に足す。
- 公開前のアプリの紹介ページは、このリポジトリに入れない（公開のリポジトリなので）。仮のページは非公開の personal の `docs/marketing/lp-drafts/` に置く。
- 新しいアプリの行: `src/features/apps/apps.data.ts` に1行足し（行き先は紹介ページ）、アイコン（132px の PNG）を `public/icons/` に置く。
- 生活ツール（`/apps/` の70本の一覧）: `src/features/apps/tools.data.ts`。App Store で公開されたら、その行に `store` を足す（「公開中」の行と、一覧のリンクに出る）。公開前の物には入れない。
- ブラウザの拡張機能: `src/features/extensions/extensions.data.ts`。公開中のストアだけを `stores` に、ブラウザごとに入れる。
- 新しい SNS: `src/shared/sns.ts` に1行足す。フッターと JSON-LD の sameAs に両方出る。アイコンは Simple Icons などの SVG のパスを写さず、ファイルから読み出して入れる。
- 技術スタック: `src/features/tech-stack/tech-stack.data.ts`。
- 新しい色や大きさ: `src/app/globals.css` の `@theme` に名前を付けて足す。
- 入力欄やダイアログなど、動く部品: shadcn/ui を使う（今は入れていない）。置き場は `src/shared/ui`。入れるときは `npx shadcn@latest init` で作る `components.json` の `aliases` を、`ui` は `@/shared/ui`、`utils` は `@/shared/lib/utils` に向ける。shadcn/ui の部品は `"use client"` を含むので、その部品に限って使ってよい。

## 確かめ方

1. `npm run check`（整形、lint、型、build）が通る。整形で止まったら `npm run format`。
2. 見た目を変えない直しでは、画面を比べる。直す前と後の `out/` を手元の http サーバーで配り、headless Chrome で PC の幅（1440、ページ全体）とスマホの幅（390。窓は 500px より狭くならないので、幅 390px の iframe に入れて撮る）を撮り、ImageMagick の `compare -metric AE` で違う画素が 0 かを見る。hover で動く所（行、技術スタック、SNS、フッターの写真）は、乗せた状態も撮って比べる。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

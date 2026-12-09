# kuwabaky.com

公式サイト。Next.js（App Router）を静的に書き出し（`output: 'export'`）、GitHub Pages で配る。クライアントコンポーネント（`"use client"`）は使わない。

## 構成の決まり

機能ごとにフォルダを分ける。1つのフォルダを読めば、その機能を直せることを軸にする。

- `src/app/`: ルート、layout、404、sitemap、robots だけ。中身は持たず、機能を並べるだけにする。
- `src/features/<機能>/`: 機能ごとの部品、データ（`*.data.ts`）、型（`types.ts`）。今の機能は hero、apps、tech-stack、contact、site-footer、not-found。
  - 外へ出す物は `index.ts` からだけ出す。外からは `@/features/<機能>` だけを import する。
  - 機能から別の機能を import しない。2つ以上で使う物は `src/shared/` に移す。
- `src/shared/`: 2つ以上の場所で使う物だけ（サイトの設定 `site.ts`、メタデータ、SNS のリンク `sns.ts`、共通の型、`ui/` の小さな部品）。shared から機能は import しない。
- 見た目は `src/app/globals.css` の1枚。クラス名とセレクタは、移す前の `index.html` と同じに保つ。
- 境界は ESLint（eslint-plugin-boundaries）が止める。`src/` の下に、上の3つのどこにも入らないファイルを置くのも止まる。

## 足す物ごとの置き場所

- 新しい機能: `src/features/<機能>/` に部品と `index.ts` を作り、`src/app/page.tsx` に並べる。
- 新しいアプリの行: `src/features/apps/apps.data.ts` に1行足し、アイコン（132px の PNG）を `public/icons/` に置く。
- 新しい SNS: `src/shared/sns.ts` に1行足す。フッターと JSON-LD の sameAs に両方出る。アイコンは Simple Icons などの SVG のパスを写さず、ファイルから読み出して入れる。
- 技術スタック: `src/features/tech-stack/tech-stack.data.ts`。

## 確かめ方

1. `npm run check`（lint、型、build）が通る。
2. 見た目を変えない直しでは、画面を比べる。直す前と後の `out/` を手元の http サーバーで配り、headless Chrome で PC の幅（1440、ページ全体）とスマホの幅（390。窓は 500px より狭くならないので、幅 390px の iframe に入れて撮る）を撮り、ImageMagick の `compare -metric AE` で違う画素が 0 かを見る。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

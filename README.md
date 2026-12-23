# kuwabaky.com

[kuwabaky.com](https://kuwabaky.com/) の中身。Next.js（App Router）と Tailwind CSS v4 で書き、静的な HTML に書き出して GitHub Pages で配る。

## コマンド

| コマンド            | すること                                                  |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | 手元で開く（http://localhost:3000）                       |
| `npm run build`     | `out/` に静的なファイルを書き出す                         |
| `npm run lint`      | ESLint（構成の境界も見る）                                |
| `npm run typecheck` | 型を確かめる                                              |
| `npm run format`    | Prettier で整える（Tailwind のクラスの並びも）            |
| `npm run check`     | 整形の確かめ、lint、typecheck、build を続けて流す         |
| `npm run deploy`    | check を流し、`out/` を `gh-pages` のブランチに push する |

## 公開の仕方

GitHub Pages が `gh-pages` のブランチの直下を配る。`npm run deploy` で、書き出した `out/` をそのブランチに push する。`public/CNAME`（独自ドメイン）と `public/.nojekyll`（`_next/` を配らせる）も一緒に入る。

## データの直し方

| 直す物                             | ファイル                                                               |
| ---------------------------------- | ---------------------------------------------------------------------- |
| アプリの一覧                       | `src/features/apps/apps.data.ts`（アイコンは `public/icons/`）         |
| アプリの紹介ページ                 | `src/features/app-pages/app-pages.data.ts`（画面は `public/screens/`） |
| 生活ツール（70本）の一覧           | `src/features/apps/tools.data.ts`                                      |
| 技術スタック                       | `src/features/tech-stack/tech-stack.data.ts`                           |
| SNS のリンク（フッターと JSON-LD） | `src/shared/sns.ts`                                                    |
| お問い合わせ                       | `src/features/contact/contact.data.ts`                                 |
| 見出しと紹介文                     | `src/features/hero/hero.data.ts`                                       |
| サイト名、説明、URL                | `src/shared/site.ts`                                                   |
| 色、文字の大きさ、長い値の名前     | `src/app/globals.css` の `@theme`                                      |
| 部品の見た目                       | その部品の `className`（Tailwind のユーティリティ）                    |

構成の決まりは [AGENTS.md](AGENTS.md)。

## アプリのプライバシーポリシー

[目次](https://kuwabaky.com/privacy/) の一覧は `src/features/privacy-directory/privacy-directory.data.ts`。公開済みアプリの日本語と英語は `public/privacy/<アプリ>/` で管理する。旧版の連絡先にはアプリの公式窓口を使う。既存の配布版やストアの旧リンクは、次の更新まで到達できる状態を維持する。

[生活ツールの共通本文](https://kuwabaky.com/apps/privacy/) は `src/features/app-privacy/app-privacy.tsx` に1つだけ置き、対応機能や対象アプリを `app-privacy.data.ts` で管理する。新機能でデータの扱いが変わるときは、該当箇所とストアの回答を同時に見直す。

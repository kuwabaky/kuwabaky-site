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

| 直す物                             | ファイル                                                       |
| ---------------------------------- | -------------------------------------------------------------- |
| アプリの一覧                       | `src/features/apps/apps.data.ts`（アイコンは `public/icons/`） |
| 技術スタック                       | `src/features/tech-stack/tech-stack.data.ts`                   |
| SNS のリンク（フッターと JSON-LD） | `src/shared/sns.ts`                                            |
| お問い合わせ                       | `src/features/contact/contact.data.ts`                         |
| 見出しと紹介文                     | `src/features/hero/hero.data.ts`                               |
| サイト名、説明、URL                | `src/shared/site.ts`                                           |
| 色、文字の大きさ、長い値の名前     | `src/app/globals.css` の `@theme`                              |
| 部品の見た目                       | その部品の `className`（Tailwind のユーティリティ）            |

構成の決まりは [AGENTS.md](AGENTS.md)。

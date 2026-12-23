# Design brief: landing page for 魚歴 (gyoreki)

The same brief goes to two designers (Fable and Astra), each working alone. The owner compares the two results side by side as phone images. Do not look for, read, or mention the other design.

Owner's words: 「lpはそのアプリの雰囲気にあったものをデザインして作ってください。」「デザインはfableとastraの両方に作らせて比較してもいいかも？」「あとページにはseoに強い技術を選定してください」

## What you design

The page at `/apps/gyoreki/`. Rewrite `src/features/app-pages/designs/gyoreki.tsx` (replace all of it). You may add files next to it (`designs/gyoreki-*.tsx`), tokens or keyframes in `src/app/globals.css`, and images under `public/lp/gyoreki/`. You may restyle the wrapper of the footer on this page only (`src/app/apps/[slug]/page.tsx`), so the page ends as one piece. Leave every other page exactly as it is.

You own the design: concept, composition, type, colour, illustration, motion. A white page with an icon, a list and hairlines is what the owner rejected. Someone who sees the first phone screen for one second should feel what this app is.

## The app

Record the fish you have eaten, one species at a time, at 5 levels. The more you record, the more the picture book fills with colour. People who enjoy sushi, travel and markets, not only anglers. Relaxed, fond of fish, a little playful. Catchphrase already in use: あなたの魚歴をつくろう。

- App palette: ground `#F0F7F4`, surface `#FFFFFF`, ink `#2F4858`, sub `#8AA0A5` (too light for small text), border `#DCE9E4`, teal `#4FA6A0`, link teal `#2B7570`, accent `#7FC8BE`. Rounded cards (20px). The icon is a yellowtail on a blue gradient (about `#7FBCDA` to `#2B6CA0`).
- Levels: 未経験 `#E6EEEA`, 食べた `#CFE6F5`, 調理した silver gradient (`#9AA6B2 #E4E9EE #FFFFFF #BFC8D1 #8B97A3`), 捌いた gold gradient (`#C9901A #F6D56B #FFF7D1 #EDBE3C #B98012`), 獲った rainbow gradient (`#FF7F95 #FFB566 #FFE566 #FFFDF2 #7FDDA0 #6DB6FF #B28BFF`). Unrecorded species are shown pale and grey; recorded ones in full colour on the level's card.

## Material (all cleared for use)

- `public/lp/gyoreki/fish-XXXX.webp` (transparent, facing left): 0001 クロマグロ, 0002 ブリ, 0003 マアジ, 0008 マサバ, 0012 マダイ, 0014 サケ, 0016 ヒラメ, 0018 カツオ, 0040 サンマ, 0048 キンメダイ, 0075 トラフグ, 0076 キアンコウ, 0082 タチウオ, 0100 アユ, 0101 ニホンウナギ, 0111 アオリイカ, 0116 マダコ, 0119 クルマエビ, 0126 イセエビ, 0128 ズワイガニ, 0137 ホタテガイ, 0154 エゾバフンウニ
- `public/lp/gyoreki/logo.png` (transparent brush logotype 魚歴, 1790×702)
- `public/screens/gyoreki-1.webp` to `-3.webp` (real app screens, 480×1043), `public/icons/gyoreki.png`
- Do not fetch or generate third-party art. Your own SVG and CSS are fine.

## Content rules

- All text comes from the `page` prop (`src/features/app-pages/app-pages.data.ts`). Show every item: name, reading, summary, store button, screens with their alt text, uses, features, facts, FAQs, privacy link, link to `/`. Do not edit the data. You may add the catchphrase, short section headings, fish names and level names. No other claims, numbers, reviews or badges.
- Added Japanese must read like normal app copy. Never write 「確かめ」. No emoji.

## Technical rules (search and speed)

- Server component only: no `"use client"`, no client JavaScript, no new dependency except `@fontsource/*` (import its CSS from the design file; web fonts for headings only). All text is real HTML text, not images. One `h1`, then `h2`/`h3` in order. The `summary` appears near the top.
- Motion is CSS only and stops under `prefers-reduced-motion: reduce`.
- Images have width, height and alt (decorative ones `alt=""`); below the first screen use `loading="lazy"`. No layout shift.
- Phone first (390px), also good at 360, 768 and 1280. No horizontal page scroll. Contrast 4.5:1 for text, tap targets 44px or larger. Leave zoom on.
- Lighthouse mobile on the static build: SEO 100, accessibility 100, performance 95 or more.
- Read `AGENTS.md` first (Tailwind v4 utilities in `className`; tokens in `@theme`; code comments in Japanese). `npm run check` must pass.

## Check your own work

`npm run build`, serve `out/`, take full-page screenshots at 390px (scale 2) and 1280px, look at them, and improve until you would put your name on it. Return: the concept in 2 or 3 Japanese sentences, the screenshots' paths, the Lighthouse scores, and anything unfinished.

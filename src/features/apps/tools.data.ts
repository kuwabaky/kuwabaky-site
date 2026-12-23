// 並びは作った順（番号順）。名前は App Store Connect に登録した掲載名（2026-12-21 時点）。
// 公開されたら、その行に store（App Store のサブタイトルと URL）を足す。store のないアプリは、薄い色で出てリンクにならない。
// 個人情報の扱いのページ（src/features/app-privacy）の名前は、アプリの中の表記に合わせているので、ここと違う物がある。
// \u200b は、名前を折り返してよい所（ブラウザが語の切れ目を見つけられない名前にだけ入れる）。

import type { ToolGroup } from "./types";

export const toolGroups: readonly ToolGroup[] = [
  {
    id: "calculators",
    title: "電卓・価格比較",
    tools: [
      { slug: "delta", name: "見積もりの差額電卓" },
      { slug: "cheapest", name: "最安だけ残す買い物電卓" },
      { slug: "paper", name: "トイレットペーパーの価格比較" },
      { slug: "laundry", name: "わが家の洗剤代" },
      { slug: "budget", name: "買い物の予算電卓" },
      { slug: "currency", name: "海外旅行の予算電卓" },
      { slug: "breaktime", name: "休憩時間と退勤時刻の計算" },
      { slug: "cutoff", name: "受付時刻からの営業日計算" },
      { slug: "settle", name: "途中退席の割り勘" },
      { slug: "parking", name: "駐車料金の割引計算" },
    ],
  },
  {
    id: "shopping",
    title: "買い物・お金",
    tools: [
      { slug: "lookalike", name: "おつかいの写真メモ" },
      { slug: "repair", name: "家電の型番手帳" },
      { slug: "returns", name: "返品期限と返送メモ" },
      { slug: "cancel", name: "サブスク解約\u200bリマインダー" },
      { slug: "borrow", name: "借り物の返却メモ" },
      { slug: "daily", name: "1日あたりの生活費" },
      { slug: "shipping", name: "梱包費込みの送料比較" },
      { slug: "coupon", name: "クーポンの拡大鏡" },
      { slug: "rethink", name: "衝動買い防止メモ" },
      { slug: "gift", name: "ギフト券の残高メモ" },
    ],
  },
  {
    id: "home",
    title: "料理・家事",
    tools: [
      { slug: "tsuyu", name: "めんつゆの分量換算" },
      { slug: "microwave", name: "電子レンジの時間換算" },
      {
        slug: "scale",
        name: "ゼロに戻さない調味料計量",
        store: {
          description: "レシピを保存。次は何グラムまで足す？",
          href: "https://apps.apple.com/jp/app/id6848209240",
        },
      },
      { slug: "portions", name: "レシピの分量計算" },
      { slug: "batter", name: "ケーキ生地の取り分け計算" },
      { slug: "brew", name: "ドリップコーヒーの湯量計算" },
      { slug: "opened", name: "調味料の開封日メモ" },
      { slug: "refill", name: "日用品のストックメモ" },
      { slug: "dryer", name: "洗濯表示の拡大鏡" },
      { slug: "drytime", name: "洗濯開始時刻の逆算" },
    ],
  },
  {
    id: "schedule",
    title: "時間・予定",
    tools: [
      { slug: "shift", name: "シフト変更の予定チェック" },
      { slug: "trash", name: "ごみ収集日のお知らせ" },
      { slug: "filter", name: "フィルター交換メモ" },
      { slug: "pot", name: "ゆで時間タイマー" },
      { slug: "morning", name: "寝坊した朝の支度表" },
      { slug: "alarm", name: "出社と在宅勤務の起床通知" },
      { slug: "meeting", name: "会議後の返信リマインダー" },
      { slug: "lunch", name: "昼休みのリマインダー" },
      { slug: "station", name: "電車の降車リマインダー" },
      { slug: "chores", name: "すきま時間の家事選び" },
    ],
  },
  {
    id: "outdoors",
    title: "外出・移動",
    tools: [
      { slug: "turnback", name: "駐車料金の加算前通知" },
      { slug: "locker", name: "コインロッカーのリマインダー" },
      { slug: "luggage", name: "機内持ち込みサイズ比較" },
      { slug: "checkout", name: "ホテルの忘れ物チェック" },
      { slug: "chill", name: "帰り道の上着選び" },
      { slug: "rain", name: "雨の日の出発時刻" },
      { slug: "rack", name: "電車の忘れ物チェック" },
      { slug: "route", name: "駐車場の道順メモ" },
      { slug: "door", name: "改札別の乗車位置メモ" },
      { slug: "restroom", name: "駅ナカのトイレ手帳" },
    ],
  },
  {
    id: "photos-documents",
    title: "写真・書類",
    tools: [
      { slug: "compress", name: "書類写真の一括圧縮" },
      {
        slug: "bubbles",
        name: "吹き出しで切るA4印刷",
        store: {
          description: "長いスクショを会話の区切りで分割してPDFに",
          href: "https://apps.apple.com/jp/app/id6848209655",
        },
      },
      { slug: "board", name: "ホワイトボードの写真選び" },
      { slug: "passes", name: "家族の引換券ホルダー" },
      { slug: "redact", name: "スクショの名前隠し" },
      { slug: "glance", name: "写真1枚の表示タイマー" },
      { slug: "faces", name: "集合写真の顔隠し" },
      { slug: "jump", name: "ジャンプ動画のコマ選び" },
      { slug: "prints", name: "証明写真の印刷サイズ補正" },
      { slug: "card", name: "カードの両面写真" },
    ],
  },
  {
    id: "writing",
    title: "入力・共有",
    tools: [
      { slug: "chars", name: "全角カナ・半角英数字への変換" },
      { slug: "reply", name: "日程調整の返信メモ" },
      { slug: "flea", name: "フリマの値下げ電卓" },
      { slug: "ticket", name: "予約番号の拡大表示" },
      { slug: "link", name: "URLの追跡パラメータ削除" },
      { slug: "count", name: "応募フォームの文字数カウント" },
      { slug: "blanks", name: "投稿文の空行チェック" },
      { slug: "tags", name: "ハッシュタグ整理帳" },
      { slug: "snippets", name: "応募用コピペメモ" },
      { slug: "sticky", name: "ひとこと拡大メモ" },
    ],
  },
];

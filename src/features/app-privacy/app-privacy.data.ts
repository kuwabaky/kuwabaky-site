import type { AppGroup, PrivacyTopic } from "./types";

export const topics: Record<PrivacyTopic, { name: string; description: string }> = {
  photos: {
    name: "画像・動画",
    description:
      "選択または撮影した画像や動画は、この端末で処理します。写真などへのアクセス許可は端末の設定から変更できます。",
  },
  notifications: {
    name: "通知",
    description: "通知は端末内で予約します。通知の許可は「設定」から変更できます。",
  },
  externalLinks: {
    name: "外部リンク",
    description:
      "登録したリンクを開くと、開いたサイトに通信が発生します。リンク先のプライバシーポリシーが適用されます。",
  },
  calendarFile: {
    name: "予定ファイル",
    description: "自分で選んだ予定ファイルは端末内で解析します。",
  },
};

// slug はアプリからの直リンクとサポートページで共用する。共通の取り扱いだけなら topics は空にする。
export const groups: AppGroup[] = [
  {
    id: "calculators",
    title: "電卓・価格比較",
    apps: [
      { slug: "delta", name: "差額が残る電卓", topics: [] },
      { slug: "cheapest", name: "最安だけ残す買い物電卓", topics: [] },
      { slug: "paper", name: "いつもの紙より何円安い？", topics: [] },
      { slug: "laundry", name: "わが家の洗剤代", topics: [] },
      { slug: "budget", name: "予算に戻す一品", topics: [] },
      { slug: "currency", name: "値札の上限を現地通貨で", topics: [] },
      { slug: "breaktime", name: "休憩を延ばすと何時退勤？", topics: [] },
      { slug: "cutoff", name: "締め時刻つき営業日電卓", topics: [] },
      { slug: "settle", name: "途中で帰る人の仮精算", topics: [] },
      { slug: "parking", name: "駐車割引まで買い足す？", topics: [] },
    ],
  },
  {
    id: "shopping",
    title: "買い物・お金",
    apps: [
      { slug: "lookalike", name: "これと間違えないで", topics: ["photos"] },
      { slug: "repair", name: "修理の電話で読む画面", topics: ["photos"] },
      { slug: "returns", name: "返品できる最後の休日", topics: ["notifications"] },
      { slug: "cancel", name: "解約リンクに戻る通知", topics: ["notifications", "externalLinks"] },
      { slug: "borrow", name: "今度会う日に返す", topics: ["photos", "notifications"] },
      { slug: "daily", name: "買った後の一日予算", topics: [] },
      { slug: "shipping", name: "家の封筒込みで最安発送", topics: [] },
      { slug: "coupon", name: "クーポンの対象外を先に", topics: ["photos"] },
      { slug: "rethink", name: "買う理由を翌朝聞く", topics: ["notifications", "externalLinks"] },
      { slug: "gift", name: "ギフト残高を端数から使う", topics: [] },
    ],
  },
  {
    id: "home",
    title: "料理・家事",
    apps: [
      { slug: "tsuyu", name: "めんつゆを目盛りで量る", topics: [] },
      { slug: "microwave", name: "レンジの押し方まで表示", topics: [] },
      { slug: "scale", name: "ゼロに戻さない調味料計量", topics: [] },
      { slug: "portions", name: "今ある材料で何人分？", topics: [] },
      { slug: "batter", name: "型が違っても同じ深さ", topics: [] },
      { slug: "brew", name: "コーヒーの残り湯量を再配分", topics: [] },
      { slug: "opened", name: "この瓶、開けて何日？", topics: [] },
      { slug: "refill", name: "最後の詰め替えを開けたら", topics: ["photos"] },
      { slug: "dryer", name: "乾燥機に入れない服だけ", topics: ["photos"] },
      { slug: "drytime", name: "取り込み時刻から洗濯を逆算", topics: [] },
    ],
  },
  {
    id: "schedule",
    title: "時間・予定",
    apps: [
      { slug: "shift", name: "シフト変更で困る予定だけ", topics: [] },
      { slug: "trash", name: "逃すと次が遠いごみの日", topics: ["notifications"] },
      { slug: "filter", name: "フィルターの型番をその場で", topics: ["photos"] },
      { slug: "pot", name: "同じ鍋に入れる合図", topics: ["notifications"] },
      { slug: "morning", name: "寝坊した分だけ朝の支度を削る", topics: [] },
      { slug: "alarm", name: "明朝のアラームはどっち？", topics: ["notifications"] },
      { slug: "meeting", name: "会議が終わったら返信", topics: ["notifications"] },
      { slug: "lunch", name: "席に戻るまでが昼休み", topics: ["notifications"] },
      { slug: "station", name: "いつもの駅、今日だけ降りる", topics: ["notifications"] },
      { slug: "chores", name: "家事を今始めて間に合う？", topics: [] },
    ],
  },
  {
    id: "outdoors",
    title: "外出・移動",
    apps: [
      { slug: "turnback", name: "精算待ち込みの引き返し時刻", topics: ["notifications"] },
      { slug: "locker", name: "ロッカー回収の最終時刻", topics: ["notifications"] },
      { slug: "luggage", name: "全区間で通る手荷物サイズ", topics: [] },
      { slug: "checkout", name: "退室前の30秒点検", topics: [] },
      { slug: "chill", name: "昨日の帰りより寒い？", topics: [] },
      { slug: "rain", name: "今出るか、10分待つか", topics: [] },
      { slug: "rack", name: "降りる前に網棚を確認", topics: ["notifications"] },
      { slug: "route", name: "駐車場までの写真を逆再生", topics: ["photos"] },
      { slug: "door", name: "いつもの出口に近い車両", topics: [] },
      { slug: "restroom", name: "次の3駅で改札内のトイレ", topics: [] },
    ],
  },
  {
    id: "photos-documents",
    title: "写真・書類",
    apps: [
      { slug: "compress", name: "文字を優先して合計5MB", topics: ["photos"] },
      { slug: "bubbles", name: "吹き出しで切るA4印刷", topics: ["photos"] },
      { slug: "board", name: "ホワイトボードの最新版だけ", topics: ["photos"] },
      { slug: "passes", name: "家族の引換券を順に出す", topics: ["photos"] },
      { slug: "redact", name: "会話の名前をAさん・Bさんに", topics: ["photos"] },
      { slug: "glance", name: "人に見せる写真を時間で閉じる", topics: ["photos"] },
      { slug: "faces", name: "この人だけ顔を残す", topics: ["photos"] },
      { slug: "jump", name: "ジャンプの頂点を3枚に絞る", topics: ["photos"] },
      { slug: "prints", name: "証明写真の倍率を一度に試す", topics: ["photos"] },
      { slug: "card", name: "カードの表裏を撮り直す前に", topics: ["photos"] },
    ],
  },
  {
    id: "writing",
    title: "入力・共有",
    apps: [
      { slug: "chars", name: "入力欄で拒否される文字を直す", topics: [] },
      { slug: "reply", name: "候補日に○△×を付けて返信", topics: ["calendarFile"] },
      { slug: "flea", name: "フリマの値下げ返信", topics: [] },
      { slug: "ticket", name: "予約番号だけ見せる", topics: [] },
      { slug: "link", name: "リンクの必要な部分を残す", topics: [] },
      { slug: "count", name: "応募フォームの残り文字数", topics: [] },
      { slug: "blanks", name: "投稿で増える空白を見つける", topics: [] },
      { slug: "tags", name: "タグが上限を超えたら", topics: [] },
      { slug: "snippets", name: "一度使った文だけ片付ける", topics: [] },
      { slug: "sticky", name: "一度見たら消せる付箋", topics: [] },
    ],
  },
];

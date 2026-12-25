// アプリごとの紹介ページ（/apps/<slug>/）の中身。アプリを公開したら、ここに1件足す。
// 書く前に、そのアプリの AGENTS.md の「ストアの掲載で守ること」を読む（出さない語がある）。
// 料金と対応 OS は、公開中のストアの表示と同じにする。公開前の機能は書かない。

import type { AppPage } from "./types";

export const appPages: readonly AppPage[] = [
  {
    slug: "gyoreki",
    name: "魚歴",
    reading: "ぎょれき",
    title: "魚歴（ぎょれき）- 食べた魚の経験が点数になる記録アプリ",
    summary:
      "魚歴（ぎょれき）は、これまでに食べた魚を記録する iPhone アプリです。500種の魚介に、食べた、調理した、捌いた、獲ったのレベルを付けると、合計が点数になり、自分の魚の経験がひと目で分かります。",
    pitch: {
      tagline: "食べた魚の記録アプリ",
      headline: ["あなたの魚歴は、", "何点？"],
      lead: "食べた魚にレベルを付けると、合計が点数になります。これまでに何種食べて、何を捌いて、何を獲ったか。魚の経験がひと目で分かります。",
      points: ["無料", "会員登録なし", "500種の魚介"],
      signature: {
        heading: "経験が深いほど、高いレベルに",
        text: "レベルは魚ごとに1つ。お店で食べたら1点、自分で獲って食べたら4点。すべての魚の合計が、あなたの点数です。",
      },
      steps: {
        heading: "食べたら、選ぶだけ",
        items: [
          { title: "魚を探す", text: "名前や呼び名で検索するか、図鑑から選びます。" },
          { title: "レベルを選ぶ", text: "食べた、調理した、捌いた、獲ったから1つ選びます。" },
          { title: "点数が増える", text: "合計の点数と、食べた魚の種数にすぐ反映されます。" },
        ],
      },
      headings: {
        uses: "こんなときに",
        features: "魚歴でできること",
        facts: "料金と対応環境",
        faqs: "よくある質問",
        screens: "アプリの画面",
      },
      closing: ["あなたの魚歴を、", "つくろう。"],
    },
    icon: "/icons/gyoreki.png",
    screens: [
      {
        src: "/screens/gyoreki-1.webp",
        alt: "魚歴の一覧画面。点数と食べた魚の種数が上に出て、魚ごとのレベルが並んでいる",
      },
      {
        src: "/screens/gyoreki-2.webp",
        alt: "メバチの詳細画面。分布、旬、食べ方、特徴と、レベルの選択肢",
      },
      { src: "/screens/gyoreki-3.webp", alt: "食べた魚の種数と点数をまとめた共有用の画像" },
    ],
    stores: [{ label: "App Store で入手", href: "https://apps.apple.com/jp/app/id6816183382" }],
    uses: [
      "お寿司屋さんや旅先で食べた魚を、忘れずに残したい",
      "まだ食べたことのない魚を探したい",
      "魚の旬やおいしい食べ方を調べたい",
      "釣って食べた魚と、自分で捌いた魚を数えたい",
    ],
    features: [
      {
        title: "魚ごとの経験を一覧で",
        text: "どの魚を食べて、どの魚を捌いたか。図鑑を開くと、魚ごとのレベルが並びます。まだ食べていない魚も分かります。",
      },
      {
        title: "点数を1枚の画像で共有",
        text: "食べた魚の種数と点数を1枚の画像にして、X や Instagram、LINE に送れます。",
      },
      {
        title: "500種の魚介を収録",
        text: "マグロやアジなどの定番から、高級魚、川魚、深海魚、イカ、タコ、エビ、カニ、貝まで。分布、旬、食べ方、特徴も読めます。",
      },
      {
        title: "お店の呼び名でも検索",
        text: "地方名や出世魚の名前でも見つかります。「ホンマグロ」と入力すると、クロマグロが出ます。",
      },
    ],
    facts: [
      {
        label: "料金",
        value:
          "無料（広告あり）。広告をすべて非表示にする「魚歴プレミアム」には、買い切り（¥1,500）があります。",
      },
      { label: "対応", value: "iPhone、iPad（iOS / iPadOS 16.4 以降）" },
      { label: "言語", value: "日本語" },
      { label: "会員登録", value: "不要。記録は端末の中に保存します。" },
    ],
    faqs: [
      {
        question: "釣りをしない人でも使えますか？",
        answer:
          "使えます。お店やお惣菜で食べた魚を記録するためのアプリです。釣りの記録アプリとは違い、釣った場所やサイズは記録しません。",
      },
      {
        question: "魚の種類が分からないときは？",
        answer:
          "「ざっくりモード」をオンにすると、アジ、サバ、ウニなどの総称でまとめて記録できます。写真から魚の名前を判定する機能はありません。",
      },
      {
        question: "機種変更で記録を引き継げますか？",
        answer: "現在は対応していません。アプリを削除すると、記録も削除されます。",
      },
      { question: "Android 版はありますか？", answer: "現在は App Store だけで公開しています。" },
    ],
    privacyHref: "/privacy/gyoreki/",
    schema: {
      type: "MobileApplication",
      category: "LifestyleApplication",
      operatingSystem: "iOS 16.4",
    },
  },
  {
    slug: "wakusei",
    name: "わくせいゲーム",
    title: "わくせいゲーム - 惑星を合体させて進化させる無料パズルゲーム",
    summary:
      "わくせいゲームは、惑星を投げ入れて同じ惑星どうしを合体させる、iPhone の無料パズルゲームです。中心の引力に向かって360度どこからでも投げられ、冥王星から太陽まで11種類の惑星を進化させます。",
    pitch: {
      tagline: "惑星の合体パズルゲーム",
      headline: ["投げて、", "くっつけて、", "太陽へ。"],
      lead: "中心の引力に向かって、惑星を360度から投げ入れるパズルです。同じ惑星がぶつかると、ひとまわり大きな惑星に進化します。",
      points: ["無料", "通信なしで遊べる", "iPhone・iPad"],
      signature: {
        heading: "冥王星から太陽まで、11種類",
        text: "同じ惑星を2つ合わせると、次の惑星に進化します。太陽まで育てられるか、挑戦してみてください。",
      },
      steps: {
        heading: "遊び方",
        items: [
          {
            title: "投げる",
            text: "タップすると中心へまっすぐ。引っぱって離すと、向きと強さを変えられます。",
          },
          { title: "合体させる", text: "同じ惑星どうしがぶつかると、次の惑星に進化します。" },
          { title: "あふれさせない", text: "惑星が点線の外に5秒はみ出すと、ゲームオーバーです。" },
        ],
      },
      headings: {
        uses: "こんなときに",
        features: "わくせいゲームの特徴",
        facts: "料金と対応環境",
        faqs: "よくある質問",
        screens: "ゲームの画面",
      },
      closing: ["次の惑星を、", "投げてみよう。"],
    },
    icon: "/icons/wakusei.png",
    screens: [
      { src: "/screens/wakusei-1.webp", alt: "わくせいゲームのタイトル画面" },
      { src: "/screens/wakusei-2.webp", alt: "同じ惑星がぶつかって3連鎖したところ" },
      { src: "/screens/wakusei-3.webp", alt: "太陽が2つ並び、もうすぐ合体するところ" },
    ],
    stores: [{ label: "App Store で入手", href: "https://apps.apple.com/jp/app/id6817854214" }],
    uses: [
      "落ち物や合体のパズルが好きで、違う遊び方を試したい",
      "3〜5分のすき間時間に遊びたい",
      "通信できない場所でも遊びたい",
      "かわいいキャラクターや宇宙が好き",
    ],
    features: [
      {
        title: "360度から投げ入れる",
        text: "タップで中心へまっすぐ。引っぱって離すと、向きと強さを変えられます。",
      },
      {
        title: "回り続ける星系",
        text: "惑星の集まりはゆっくり回ります。引力と回転を読んで、ねらった場所に届けます。",
      },
      {
        title: "顔のある11種類の惑星",
        text: "おねむな月、やんちゃな火星、元気な地球。合体すると笑い、あふれそうになると冷や汗をかきます。",
      },
      {
        title: "今週と歴代のランキング",
        text: "ニックネームだけで参加できます。今週のランキングは毎週月曜0時（日本時間）に新しくなります。",
      },
    ],
    facts: [
      {
        label: "料金",
        value: "無料（広告あり）。アプリ内課金「広告を消す」は ¥400 の買い切りです。",
      },
      { label: "対応", value: "iPhone、iPad（iOS / iPadOS 15 以降）" },
      { label: "言語", value: "日本語、英語" },
      { label: "通信", value: "なしでも遊べます。ランキングには接続が必要です。" },
    ],
    faqs: [
      {
        question: "スイカゲームとは何が違いますか？",
        answer:
          "同じ物どうしを合体させて大きくする点は似ています。わくせいゲームは箱の上から落とすのではなく、中心の引力に向かって360度から投げ入れます。別の会社の作品で、関係はありません。",
      },
      {
        question: "ゲームオーバーになる条件は？",
        answer: "惑星が点線の外に5秒はみ出すと終わりです。その前に内側へ戻せば続けられます。",
      },
      {
        question: "ゲームオーバーのあとに復活できますか？",
        answer: "広告を見ると、1プレイに1回だけ復活できます。",
      },
      { question: "Android 版はありますか？", answer: "現在は App Store だけで公開しています。" },
    ],
    privacyHref: "/privacy/wakusei/",
    schema: { type: "VideoGame", category: "GameApplication", operatingSystem: "iOS 15" },
  },
  {
    slug: "hitoji",
    name: "ひとじ",
    title: "ひとじ - 自分の一年を漢字1字で表す無料の診断アプリ",
    summary:
      "ひとじは、12問に答えると自分の一年を漢字1字で表す、iPhone の無料の診断アプリです。結果は16の型と48の字から決まり、筆で書いた字をカードにして送れます。",
    pitch: {
      tagline: "今年のあなたの漢字がわかる診断アプリ",
      headline: ["あなたの一年を、", "漢字1字に。"],
      lead: "12問に答えると、今年のあなたを表す漢字が1字、筆で書かれます。一年を振り返る時間を、年の終わりに。",
      points: ["無料", "名前も生年月日も不要", "12問"],
      signature: {
        heading: "一年は、16の型に分かれる",
        text: "型ごとに3つの字があります。あなたの一年は、どの型でしょうか。",
      },
      steps: {
        heading: "質問に答えて、1字を受け取る",
        items: [
          { title: "12問に答える", text: "今年の過ごし方を、4つの答えから選びます。" },
          { title: "1字が書かれる", text: "答えにいちばん合う字が、筆順どおりに書かれます。" },
          { title: "カードにして送る", text: "縦長の画像にして、写真や SNS に残せます。" },
        ],
      },
      headings: {
        uses: "こんなときに",
        features: "ひとじでできること",
        facts: "料金と対応環境",
        faqs: "よくある質問",
        screens: "アプリの画面",
      },
      closing: ["今年のあなたは、", "どんな字ですか。"],
    },
    icon: "/icons/hitoji.png",
    screens: [
      { src: "/screens/hitoji-1.webp", alt: "質問の画面。答えるたびに墨が字の形に近づく" },
      { src: "/screens/hitoji-2.webp", alt: "結果の画面。筆で書いた「貫」の字と一年の型" },
      { src: "/screens/hitoji-3.webp", alt: "漢字1字と型の名前をまとめた縦長のカード" },
    ],
    stores: [{ label: "App Store で入手", href: "https://apps.apple.com/jp/app/id6835277325" }],
    uses: [
      "自分の一年を漢字1字にすると何になるか知りたい",
      "年末年始に、家族や友だちと一年を振り返りたい",
      "一年のまとめを SNS に投稿したい",
      "日記を書いていなくても、一年を振り返りたい",
    ],
    features: [
      {
        title: "12問に答えるだけ",
        text: "今年の過ごし方を4つの答えから選びます。生年月日や名前は入力しません。",
      },
      {
        title: "16の型と48の字",
        text: "一年の型ごとに3つの字があり、答えにいちばん合う1字が筆順どおりに書かれます。ほかの2字にも変えられます。",
      },
      {
        title: "答えから決まる結果",
        text: "同じ答えなら、いつも同じ結果です。回答の内訳も確認できます。",
      },
      {
        title: "カードにして共有",
        text: "縦長の画像を写真に保存し、SNS やメッセージで送れます。",
      },
    ],
    facts: [
      { label: "料金", value: "無料（広告あり）。アプリ内課金はありません。" },
      { label: "対応", value: "iPhone（iOS 17 以降）" },
      { label: "言語", value: "日本語" },
      { label: "会員登録", value: "不要。答えと結果は端末の中に保存します。" },
    ],
    faqs: [
      {
        question: "生年月日や名前で決まるのですか？",
        answer: "いいえ。結果は、今年の過ごし方についての12問の答えだけで決まります。",
      },
      {
        question: "選ばれた漢字は変えられますか？",
        answer: "同じ型の中にある、ほかの2字に変えられます。",
      },
      {
        question: "答えはどこかに送られますか？",
        answer: "送りません。答えと結果は iPhone の中に保存します。",
      },
      { question: "Android 版はありますか？", answer: "現在は App Store だけで公開しています。" },
    ],
    privacyHref: "/privacy/ichiji/",
    schema: {
      type: "MobileApplication",
      category: "LifestyleApplication",
      operatingSystem: "iOS 17",
    },
  },
  {
    slug: "matome-blocker",
    name: "まとめサイトブロッカー",
    title: "まとめサイトブロッカー - iPhone の Safari でまとめサイトをブロック",
    summary:
      "まとめサイトブロッカーは、iPhone の Safari でまとめサイトを開く前にブロックするアプリです。サイトを1つずつ登録しなくても、既知のまとめサイトを自動で止めます。",
    pitch: {
      tagline: "まとめサイトをブロックする iPhone アプリ",
      headline: ["まとめサイト、", "開く前に止まる。"],
      lead: "検索のついでに開いて、気づけば時間が過ぎている。そうなる前に、Safari でまとめサイトを止めます。",
      points: ["はじめの7日間は無料", "サイトの登録は不要", "閲覧履歴は保存しない"],
      signature: {
        heading: "「つい開く」が、ここで止まる",
        text: "まとめサイトへのリンクをタップしても、ページは開かず、ブロックしたことを知らせる画面が出ます。",
      },
      steps: {
        heading: "設定は一度だけ",
        items: [
          { title: "アプリをインストール", text: "App Store からダウンロードします。" },
          {
            title: "機能拡張をオンにする",
            text: "設定アプリの「Safari」→「機能拡張」で、2つの項目をオンにします。",
          },
          { title: "いつもどおり Safari を使う", text: "まとめサイトだけが、開く前に止まります。" },
        ],
      },
      headings: {
        uses: "こんなときに",
        features: "まとめサイトブロッカーでできること",
        facts: "料金と対応環境",
        faqs: "よくある質問",
      },
      closing: ["まとめサイトを見ない", "毎日を、今日から。"],
    },
    icon: "/icons/matome.png",
    screens: [],
    stores: [{ label: "App Store で入手", href: "https://apps.apple.com/jp/app/id6806220167" }],
    uses: [
      "まとめサイトを見るのをやめたい",
      "検索のついでに、まとめサイトを開いてしまう",
      "スクリーンタイムにサイトを1つずつ登録するのが大変",
      "自分で決めた制限を、すぐに解除してしまう",
    ],
    features: [
      {
        title: "開く前に自動でブロック",
        text: "既知のまとめサイトは、公開しているリストをもとに、ページが開く前に止めます。",
      },
      {
        title: "知らないまとめサイトにも対応",
        text: "レス形式や引用の多さなどの特徴から見分け、警告の画面を表示します。",
      },
      {
        title: "解除しにくい保管コード",
        text: "6桁のコードを5個表示し、正解は1個だけです。紙にメモして、必要なときに探して試します。",
      },
      {
        title: "守った時間を表示",
        text: "今週止めた回数と守った時間を、Safari の機能拡張の画面で見られます。",
      },
    ],
    facts: [
      {
        label: "料金",
        value:
          "ダウンロードは無料。はじめの7日間は、すべての機能を無料で使えます。月額、年額、買い切りのプランがあります。金額は App Store でご確認ください。",
      },
      { label: "対応", value: "iPhone、iPad の Safari（iOS / iPadOS 16.4 以降）" },
      {
        label: "プライバシー",
        value:
          "ブロックや警告が出たときのサイト名と時刻だけを端末に保存します。閲覧履歴は保存せず、外部にも送りません。",
      },
    ],
    faqs: [
      {
        question: "Chrome やアプリの中のブラウザでも動きますか？",
        answer: "動きません。Safari 専用の機能拡張です。",
      },
      {
        question: "すべてのまとめサイトをブロックできますか？",
        answer:
          "サイトの作りによっては、ブロックできない場合があります。既知のサイトのリストと、ページの特徴の両方で見分けます。",
      },
      {
        question: "スクリーンタイムとの違いは？",
        answer:
          "スクリーンタイムは、制限するサイトを自分で登録します。まとめサイトブロッカーは、まとめサイトのリストをあらかじめ用意しています。",
      },
      {
        question: "使い始めるには何をしますか？",
        answer:
          "設定アプリの「Safari」→「機能拡張」で、このアプリの2つの項目をオンにします。設定は一度だけです。",
      },
    ],
    privacyHref: "/privacy/matome/",
    schema: {
      type: "MobileApplication",
      category: "UtilitiesApplication",
      operatingSystem: "iOS 16.4",
    },
  },
  {
    slug: "maya",
    name: "マヤ暦カレンダー",
    title: "マヤ暦カレンダー - 今日のKINと紋章が分かる日本語のiPhoneアプリ",
    summary:
      "マヤ暦カレンダーは、今日のKINと紋章、銀河の音が日本語で分かる iPhone アプリです。ドリームスペルの数え方で、カレンダーのどの日にもKINが付き、予定や日記と一緒に見返せます。",
    pitch: {
      tagline: "日本語のマヤ暦アプリ",
      headline: ["今日のKINと、", "一日をはじめる。"],
      lead: "今日の紋章と銀河の音、ウェイブスペルの何日目か。マヤ暦の一日が、ホーム画面のウィジェットでも分かります。",
      points: ["無料", "広告なし", "会員登録なし"],
      signature: {
        heading: "20の紋章と、13の音",
        text: "紋章と音の組み合わせは260通り。260日で、暦がひとめぐりします。",
      },
      steps: {
        heading: "自分のKINを調べる",
        items: [
          { title: "生年月日を入力", text: "入力した内容は、iPhone の中だけに保存します。" },
          { title: "自分のKINが分かる", text: "KINの番号、紋章、銀河の音を表示します。" },
          { title: "カレンダーで見返す", text: "予定や日記にも、その日のKINが付きます。" },
        ],
      },
      headings: {
        uses: "こんなときに",
        features: "マヤ暦カレンダーでできること",
        facts: "料金と対応環境",
        faqs: "よくある質問",
        screens: "アプリの画面",
      },
      closing: ["今日のKINを、", "見てみませんか。"],
    },
    icon: "/icons/maya.png",
    screens: [
      { src: "/screens/maya-1.webp", alt: "今日のKINの画面。KIN 117、赤い地球、音13" },
      { src: "/screens/maya-2.webp", alt: "月のカレンダー。日ごとにKINの音と予定が付いている" },
      { src: "/screens/maya-3.webp", alt: "260日のツォルキン表" },
    ],
    stores: [{ label: "App Store で入手", href: "https://apps.apple.com/jp/app/id6842336546" }],
    uses: [
      "今日のKINと紋章を毎日見たい",
      "生年月日から自分のKINを調べたい",
      "マヤ暦の手帳のように、予定や日記にKINを残したい",
      "家族や友だちのKINと、自分との関係を見たい",
    ],
    features: [
      {
        title: "今日のKINをひと目で",
        text: "紋章、銀河の音、ウェイブスペルの何日目かを表示します。ホーム画面のウィジェットでも見られます。",
      },
      {
        title: "KINの付いたカレンダー",
        text: "年、月、週、日の表示を切り替えられます。どの日にも、その日のKINが付きます。",
      },
      {
        title: "260日のツォルキン表",
        text: "今日のKINと自分のKINの場所を、表の中で見られます。",
      },
      {
        title: "KINと一緒に残る日記",
        text: "日記や予定を書くと、その日のKINも保存されます。",
      },
    ],
    facts: [
      {
        label: "料金",
        value:
          "無料。広告はありません。4人目からの登録や通知などを使えるプレミアム（月額、年額）があります。金額は App Store でご確認ください。",
      },
      { label: "対応", value: "iPhone（iOS 18 以降）" },
      { label: "言語", value: "日本語" },
      { label: "会員登録", value: "不要。生年月日、日記、予定は端末の中に保存します。" },
    ],
    faqs: [
      {
        question: "KINはどの数え方で計算していますか？",
        answer:
          "ドリームスペルの数え方です。2月29日はKINを持たない日として、前の日と同じKINに印を付けて表示します。",
      },
      {
        question: "自分のKINは無料で分かりますか？",
        answer: "分かります。生年月日を入力すると、KIN、紋章、音を表示します。",
      },
      {
        question: "家族や友だちも登録できますか？",
        answer: "3人まで無料で登録できます。4人目からはプレミアムが必要です。",
      },
      { question: "Android 版はありますか？", answer: "現在は App Store だけで公開しています。" },
    ],
    schema: {
      type: "MobileApplication",
      category: "LifestyleApplication",
      operatingSystem: "iOS 18",
    },
  },
  {
    slug: "hide-for-you",
    name: "Hide For You",
    title: "Hide For You - X（Twitter）のおすすめタブとトレンドを非表示にする拡張機能",
    summary:
      "Hide For You は、ブラウザで開いた X（旧Twitter）のおすすめタブとトレンドを非表示にする、無料の拡張機能です。Chrome、Edge、Firefox と、iPhone、iPad、Mac の Safari で使えます。",
    pitch: {
      tagline: "X（旧Twitter）のおすすめを非表示にする拡張機能",
      headline: ["見たい人の", "投稿だけ、見る。"],
      lead: "X を開くと、いつの間にかおすすめを見ている。その「おすすめ」タブとトレンドを、画面から隠します。",
      points: ["無料", "4つのブラウザに対応", "日本語・英語"],
      signature: {
        heading: "使う前と、使ったあと",
        text: "「おすすめ」のタブとトレンドが消えて、フォロー中の投稿と検索が残ります。",
      },
      steps: {
        heading: "追加したら、すぐ使える",
        items: [
          {
            title: "ブラウザを選んで追加",
            text: "Chrome、Edge、Firefox、Safari のストアから追加します。",
          },
          { title: "X を開く", text: "ブラウザで x.com を開きます。" },
          {
            title: "フォロー中の投稿を見る",
            text: "おすすめとトレンドが非表示になります。Safari では、はじめに「フォロー中」を選んでください。",
          },
        ],
      },
      headings: {
        uses: "こんなときに",
        features: "Hide For Youでできること",
        facts: "料金と対応環境",
        faqs: "よくある質問",
      },
      closing: ["フォロー中だけの、", "静かなタイムラインへ。"],
    },
    icon: "/icons/hide-for-you.png",
    screens: [],
    figure: {
      src: "/screens/hide-for-you.svg",
      alt: "使う前と使ったあとの比較図。おすすめタブとトレンドが消え、フォロー中の投稿と検索欄が残る",
    },
    stores: [
      {
        label: "Chrome に追加",
        href: "https://chromewebstore.google.com/detail/hide-for-you-and-trends-o/glnnfppoejfekbjpblhbjaoemdolgfmj",
      },
      {
        label: "Edge に追加",
        href: "https://microsoftedge.microsoft.com/addons/detail/egmmpbnooahokcdaknmgegjmdkdcomlg",
      },
      {
        label: "Firefox に追加",
        href: "https://addons.mozilla.org/ja/firefox/addon/hide-for-you-and-trends-on-x/",
      },
      { label: "Safari に追加", href: "https://apps.apple.com/jp/app/id6849443823" },
    ],
    uses: [
      "X でフォロー中の投稿だけを見たい",
      "おすすめタブに何度も戻されるのが気になる",
      "トレンドを見て時間を使いすぎてしまう",
      "iPhone の Safari でもおすすめタブを隠したい",
    ],
    features: [
      {
        title: "おすすめタブを非表示",
        text: "ホームで「フォロー中」を見ている間、「おすすめ」のタブが隠れます。",
      },
      {
        title: "トレンドを非表示",
        text: "「話題を検索」と右サイドバーのトレンドを隠します。検索はそのまま使えます。",
      },
      { title: "4つのブラウザに対応", text: "Chrome、Edge、Firefox、Safari で使えます。" },
    ],
    facts: [
      { label: "料金", value: "無料" },
      {
        label: "対応",
        value: "Chrome、Edge、Firefox、Safari（iPhone と iPad は iOS / iPadOS 16.4 以降）",
      },
      { label: "言語", value: "日本語、英語" },
    ],
    faqs: [
      {
        question: "X の公式アプリでも使えますか？",
        answer: "使えません。ブラウザで開いた x.com だけが対象です。",
      },
      {
        question: "「フォロー中」に自動で切り替わりますか？",
        answer:
          "Chrome、Edge、Firefox では、自動で切り替わります。Safari では自動で切り替わらないので、ホームで「フォロー中」を選んでください。",
      },
      {
        question: "X の公式の機能ですか？",
        answer:
          "いいえ。非公式の拡張機能です。X の画面が変わると、一部の機能が動かなくなる場合があります。",
      },
    ],
    schema: {
      type: "SoftwareApplication",
      category: "BrowserApplication",
      operatingSystem: "Chrome, Edge, Firefox, Safari",
    },
  },
];

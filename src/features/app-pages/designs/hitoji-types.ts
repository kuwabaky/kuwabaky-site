export type Season = "spring" | "summer" | "autumn" | "winter";

/** ひとじの一年の型。名前と字は、アプリの診断の中身と同じにする。 */
export const yearTypes: readonly { season: Season; name: string; kanji: string }[] = [
  { season: "spring", name: "教わって伸びた人", kanji: "伸習学" },
  { season: "spring", name: "殻をやぶった人", kanji: "変改新" },
  { season: "spring", name: "こつこつ磨いた人", kanji: "励研磨" },
  { season: "spring", name: "暮らしを整えた人", kanji: "整澄清" },
  { season: "summer", name: "輪を広げた人", kanji: "交輪結" },
  { season: "summer", name: "仲間と駆けぬけた人", kanji: "駆熱挑" },
  { season: "summer", name: "道を切りひらいた人", kanji: "進旅拓" },
  { season: "summer", name: "身軽に飛びだした人", kanji: "渡風飛" },
  { season: "autumn", name: "みんなで実らせた人", kanji: "実祝豊" },
  { season: "autumn", name: "支えにまわった人", kanji: "支託譲" },
  { season: "autumn", name: "一段ずつ積みあげた人", kanji: "築重積" },
  { season: "autumn", name: "ひとすじに貫いた人", kanji: "貫芯徹" },
  { season: "winter", name: "ぬくもりを育てた人", kanji: "温寄和" },
  { season: "winter", name: "肩の荷をおろした人", kanji: "緩頼解" },
  { season: "winter", name: "じっくり根を張った人", kanji: "根養蓄" },
  { season: "winter", name: "静かに休んだ人", kanji: "静憩休" },
];

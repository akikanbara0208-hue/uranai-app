// 姉妹アプリ（別売りの鑑定アプリ）の紹介文と、どの占いのあとに何を勧めるかの対応表。
// 文言・値段は各LPの記載に合わせる。LPの内容が変わったらここも直す
export type SisterAppId = "hoshi" | "kasou";

export type SisterApp = {
  id: SisterAppId;
  name: string;
  hook: string; // LPのキャッチ
  short: string; // 何ができるか（左欄用の短い説明）
  cta: string;
  ctaShort: string; // 狭い欄のボタン用
  href: string;
  image: string;
};

export const SISTER_APPS: Record<SisterAppId, SisterApp> = {
  hoshi: {
    id: "hoshi",
    name: "星のカルテ",
    hook: "あなたが動くべき時期、知っていますか？",
    short: "インド占星術で、向いていることと動く時期がわかる",
    cta: "無料で見てみる",
    ctaShort: "無料で見てみる",
    href: "https://indo-senseijutsu-lp.pages.dev/",
    image: "/recommend/hoshi-no-karte.jpg",
  },
  kasou: {
    id: "kasou",
    name: "家相日和",
    hook: "吉方位に引越しても、あなたに合うとは限りません。",
    short: "引越し先の家の方角の良し悪しが、何軒でもわかる",
    cta: "候補の家を鑑定してみる",
    ctaShort: "鑑定してみる",
    href: "https://kasou-biyori-hikkoshi.pages.dev/",
    image: "/recommend/kasou-biyori.jpg",
  },
};

// 申し込みの条件（値段は日付で変わるので、その日の値段を返す）
export function appOffer(id: SisterAppId, now: Date = new Date()): string {
  if (id === "hoshi") return "登録無料・葉の鑑定を1回無料で見られます";
  // 家相日和の値段表（LP記載）: 〜2027/1/3 19,800円 → 〜2/3 25,800円 → 以降 29,800円（買い切り・税込）
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (jst <= "2027-01-03") return "いまは買い切り19,800円（1月3日まで）";
  if (jst <= "2027-02-03") return "いまは買い切り25,800円（2月3日まで）";
  return "買い切り29,800円（税込）";
}

// 占いのあとに出す紹介。lead はその占いを読んだ人に向けたひとこと
const HOSHI_STAR = "星の配置からもう一歩。インド占星術で、あなたが「動く時期」まで読むアプリがあります。";
const HOSHI_BIRTH = "生まれた日から読む占いが気になる方へ。インド占星術で「向いていること」と「動く時期」を読むアプリがあります。";
const KASOU_DIR = "動いてよい方角だけでなく、引越し先の家の向きと間取りまで鑑定するアプリがあります。";
const KASOU_DAY = "引越しの日取りが気になる方へ。候補の家ごとに、引越しによい日・避けたい日と方角を鑑定するアプリがあります。";

export const RELATED_APP: Record<string, { app: SisterAppId; lead: string }> = {
  vedic: { app: "hoshi", lead: "いま読んだヴェーダ占星術（インド占星術）を、生まれた時刻と場所まで使って、全22章でじっくり読めるアプリがあります。" },
  sukuyo: { app: "hoshi", lead: "宿曜占星術のもとになったインド占星術で、「向いていること」と「動く時期」を読むアプリがあります。" },
  astrology: { app: "hoshi", lead: HOSHI_STAR },
  transit: { app: "hoshi", lead: HOSHI_STAR },
  compatibility: { app: "hoshi", lead: HOSHI_STAR },
  "birth-day": { app: "hoshi", lead: HOSHI_STAR },
  egypt: { app: "hoshi", lead: HOSHI_STAR },
  babylon: { app: "hoshi", lead: HOSHI_STAR },
  tibetan: { app: "hoshi", lead: HOSHI_STAR },
  "shichu-suimei": { app: "hoshi", lead: HOSHI_BIRTH },
  sanmeigaku: { app: "hoshi", lead: HOSHI_BIRTH },
  shibi: { app: "hoshi", lead: HOSHI_BIRTH },
  "birth-code": { app: "hoshi", lead: HOSHI_BIRTH },
  comprehensive: { app: "hoshi", lead: HOSHI_BIRTH },
  "feng-shui": { app: "kasou", lead: "風水を、あなたが住む家そのもので。候補の家の向きと間取りから、方角ごとの良し悪しを鑑定するアプリがあります。" },
  "kyusei-kigaku": { app: "kasou", lead: KASOU_DIR },
  "kyusei-compat": { app: "kasou", lead: KASOU_DIR },
  rokuyo: { app: "kasou", lead: KASOU_DAY },
  "juni-choku": { app: "kasou", lead: KASOU_DAY },
};

// トップの分類ごとに、その下へ出す紹介
export const CATEGORY_APP: Record<string, { app: SisterAppId; lead: string }> = {
  astrology: { app: "hoshi", lead: "星の占いが好きな方へ。インド占星術で「向いていること」と「動く時期」を読むアプリ" },
  ancient: { app: "hoshi", lead: "ヴェーダ占星術が気になった方へ。インド占星術を全22章で読むアプリ" },
  eastern: { app: "kasou", lead: "風水・九星気学が好きな方へ。引越し先の家の方角を鑑定するアプリ" },
};

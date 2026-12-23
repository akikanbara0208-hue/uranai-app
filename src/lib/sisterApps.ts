// 姉妹アプリ（別の鑑定アプリ）の紹介。主役は占い堂なので、案内は控えめに
// 「同じ系統が好きならこちらもどうですか」程度にとどめる。文言はLPの記載に合わせる
export type SisterAppId = "hoshi" | "kasou";

export type SisterApp = {
  id: SisterAppId;
  name: string;
  short: string; // 何ができるか
  href: string;
  image: string;
};

export const SISTER_APPS: Record<SisterAppId, SisterApp> = {
  hoshi: {
    id: "hoshi",
    name: "星のカルテ",
    short: "インド占星術で、向いていることと動く時期がわかる",
    href: "https://indo-senseijutsu-lp.pages.dev/",
    image: "/recommend/hoshi-no-karte.jpg",
  },
  kasou: {
    id: "kasou",
    name: "家相日和",
    short: "引越し先の家の方角の良し悪しがわかる",
    href: "https://kasou-biyori-hikkoshi.pages.dev/",
    image: "/recommend/kasou-biyori.jpg",
  },
};

// 占いの結果の下に、同じ系統の占いのときだけ出すひとこと
const HOSHI = { app: "hoshi" as const, lead: "星の占いが好きな方には、インド占星術の「星のカルテ」もおすすめです。" };
const KASOU = { app: "kasou" as const, lead: "方角が気になる方には、引越し先の家の方角を鑑定する「家相日和」もおすすめです。" };

export const RELATED_APP: Record<string, { app: SisterAppId; lead: string }> = {
  vedic: { app: "hoshi", lead: "インド占星術をもっと詳しく読みたい方には、「星のカルテ」もおすすめです。" },
  sukuyo: HOSHI,
  astrology: HOSHI,
  transit: HOSHI,
  compatibility: HOSHI,
  "feng-shui": KASOU,
  "kyusei-kigaku": KASOU,
};

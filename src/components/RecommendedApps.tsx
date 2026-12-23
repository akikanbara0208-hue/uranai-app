// 姉妹アプリの紹介枠。各アプリのLP（登録ページ）へ新しいタブで送る
const APPS = [
  {
    name: "星のカルテ",
    text: "生年月日と生まれた時刻・場所から、インド占星術であなたに「向いていること」と「動く時期」を読みます。全22章の鑑定をアプリでじっくり読めます。",
    href: "https://indo-senseijutsu-lp.pages.dev/",
    image: "/recommend/hoshi-no-karte.jpg",
    alt: "星のカルテ ― あなたが動くべき時期、知っていますか？",
  },
  {
    name: "家相日和",
    text: "家の方角ごとの良し悪しと、あなたが動いてよい方角を鑑定します。引越し先の候補の家を何軒でも比べられます。",
    href: "https://kasou-biyori-hikkoshi.pages.dev/",
    image: "/recommend/kasou-biyori.jpg",
    alt: "家相日和 ― 吉方位に引越しても、あなたに合うとは限りません。",
  },
];

export default function RecommendedApps({ className = "" }: { className?: string }) {
  return (
    <aside className={className}>
      <p className="text-xs font-bold gold-text mb-2">✦ こちらもおすすめ</p>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
        {APPS.map((app) => (
          <a
            key={app.href}
            href={app.href}
            target="_blank"
            rel="noopener"
            className="flex flex-col rounded-lg overflow-hidden border border-yellow-500/30 bg-white/60 hover:border-yellow-500/60 transition"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.image} alt={app.alt} width={480} height={360} className="w-full aspect-[4/3] object-cover object-top" />
            <div className="p-2.5 flex flex-col flex-1">
              <p className="text-base font-bold gold-text">{app.name}</p>
              <p className="text-xs text-gray-700 leading-relaxed mt-1 mb-2.5">{app.text}</p>
              <span className="mt-auto pt-0 block text-center text-xs gold-text border border-yellow-500/50 rounded-full py-1">
                詳しく見る →
              </span>
            </div>
          </a>
        ))}
      </div>
    </aside>
  );
}

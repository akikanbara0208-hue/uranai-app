// 姉妹アプリの紹介枠。各アプリのLP（登録ページ）へ新しいタブで送る
const APPS = [
  {
    name: "星のカルテ",
    kind: "インド占星術",
    href: "https://indo-senseijutsu-lp.pages.dev/",
    image: "/recommend/hoshi-no-karte.jpg",
    alt: "星のカルテ ― あなたが動くべき時期、知っていますか？",
    text: "生年月日・生まれた時刻と場所から「向いていること」と「動く時期」を読みます。",
  },
  {
    name: "家相日和",
    kind: "家相・引越し",
    href: "https://kasou-biyori-hikkoshi.pages.dev/",
    image: "/recommend/kasou-biyori.jpg",
    alt: "家相日和 ― 吉方位に引越しても、あなたに合うとは限りません。",
    text: "家の方角ごとの良し悪しと、あなたが動いてよい方角を出します。候補の家は何軒でも鑑定できます。",
  },
];

export default function RecommendedApps({ className = "" }: { className?: string }) {
  return (
    <aside className={className}>
      <p className="text-sm font-bold gold-text mb-1">✦ おすすめアプリ</p>
      <p className="text-xs text-gray-400 mb-4">こちらもいかがですか？</p>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
        {APPS.map((app) => (
          <a
            key={app.href}
            href={app.href}
            target="_blank"
            rel="noopener"
            className="card-mystical rounded-xl overflow-hidden flex flex-col"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.image} alt={app.alt} width={480} height={720} loading="lazy" className="w-full h-auto" />
            <div className="p-3 flex flex-col gap-2 flex-1">
              <div>
                <p className="text-[11px] text-purple-300">{app.kind}</p>
                <h3 className="text-base font-bold gold-text">{app.name}</h3>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed flex-1">{app.text}</p>
              <span className="block text-center text-sm font-bold text-gray-900 rounded-full py-2 bg-gradient-to-r from-yellow-500 to-yellow-300">
                詳しく見る →
              </span>
            </div>
          </a>
        ))}
      </div>
    </aside>
  );
}

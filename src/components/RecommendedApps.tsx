// 姉妹アプリの紹介枠。各アプリのLP（登録ページ）へ新しいタブで送る
const APPS = [
  {
    name: "星のカルテ",
    text: "インド占星術で、向いていることと動く時期がわかる",
    href: "https://indo-senseijutsu-lp.pages.dev/",
    image: "/recommend/hoshi-no-karte.jpg",
    alt: "星のカルテ ― あなたが動くべき時期、知っていますか？",
  },
  {
    name: "家相日和",
    text: "引越し先の家の方角の良し悪しがわかる",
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
            className="flex flex-col rounded-lg border border-yellow-500/30 bg-white/60 p-2.5 hover:border-yellow-500/60 transition"
          >
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={app.image} alt="" width={28} height={28} className="w-7 h-7 rounded object-cover object-[50%_65%] shrink-0" />
              <p className="text-sm font-bold gold-text">{app.name}</p>
            </div>
            <p className="text-xs text-gray-700 leading-snug mt-1.5 mb-2">{app.text}</p>
            <span className="mt-auto block text-center text-xs gold-text border border-yellow-500/50 rounded-full py-1">
              詳しく見る →
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}

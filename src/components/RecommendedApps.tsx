// 姉妹アプリの紹介枠。各アプリのLP（登録ページ）へ新しいタブで送る
const APPS = [
  {
    name: "星のカルテ",
    kind: "インド占星術",
    href: "https://indo-senseijutsu-lp.pages.dev/",
    image: "/recommend/hoshi-no-karte.jpg",
  },
  {
    name: "家相日和",
    kind: "家相・引越し",
    href: "https://kasou-biyori-hikkoshi.pages.dev/",
    image: "/recommend/kasou-biyori.jpg",
  },
];

export default function RecommendedApps({ className = "" }: { className?: string }) {
  return (
    <aside className={className}>
      <p className="text-xs font-bold gold-text mb-2">✦ こちらもおすすめ</p>
      <div className="flex flex-col gap-2">
        {APPS.map((app) => (
          <a
            key={app.href}
            href={app.href}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 rounded-lg border border-yellow-500/40 bg-white/60 px-2 py-1.5 hover:bg-yellow-500/10 transition"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.image} alt="" width={32} height={32} className="w-8 h-8 rounded object-cover object-[50%_65%] shrink-0" />
            <span className="flex-1 min-w-0 leading-tight">
              <span className="block text-[10px] text-purple-400">{app.kind}</span>
              <span className="block text-sm font-bold gold-text">{app.name}</span>
            </span>
            <span className="text-xs gold-text shrink-0">→</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

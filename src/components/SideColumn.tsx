import Link from "next/link";
import { SITE_NOTICES, type SiteNotice } from "@/lib/siteNotices";

// トップの左欄。占いの一覧とは線で仕切り、「お知らせ」「こちらもおすすめ」「アカウント」を見出し付きで並べる
const APPS = [
  {
    name: "星のカルテ",
    text: "インド占星術で、向いていることと動く時期がわかる",
    href: "https://indo-senseijutsu-lp.pages.dev/",
    image: "/recommend/hoshi-no-karte.jpg",
  },
  {
    name: "家相日和",
    text: "引越し先の家の方角の良し悪しがわかる",
    href: "https://kasou-biyori-hikkoshi.pages.dev/",
    image: "/recommend/kasou-biyori.jpg",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-xs font-bold gold-text tracking-wider whitespace-nowrap">✦ {children}</span>
      <span className="h-px flex-1 bg-yellow-500/25" />
    </div>
  );
}

function NoticeItem({ notice }: { notice: SiteNotice }) {
  const body = (
    <>
      <span className="block text-[11px] text-gray-400">{notice.date}</span>
      <span className="block text-xs text-gray-700 leading-snug">{notice.text}</span>
    </>
  );
  return (
    <li className="py-2 border-b border-yellow-500/10 last:border-b-0">
      {notice.href ? (
        <Link href={notice.href} className="block hover:opacity-70 transition">{body}</Link>
      ) : (
        body
      )}
    </li>
  );
}

const linkRow = "block py-2 text-xs text-gray-600 hover:text-yellow-600 transition border-b border-yellow-500/10 last:border-b-0";

export default function SideColumn({
  className = "",
  notices = SITE_NOTICES,
  isAdmin = false,
}: {
  className?: string;
  notices?: SiteNotice[];
  isAdmin?: boolean;
}) {
  return (
    <aside className={className}>
      <div className="space-y-8 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
      {notices.length > 0 && (
        <section>
          <SectionTitle>お知らせ</SectionTitle>
          <ul className="-mt-2">
            {notices.map((n, i) => (
              <NoticeItem key={i} notice={n} />
            ))}
          </ul>
        </section>
      )}

      <section>
        <SectionTitle>こちらもおすすめ</SectionTitle>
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
      </section>

      <section>
        <SectionTitle>アカウント</SectionTitle>
        <nav className="-mt-2">
          {isAdmin && (
            <Link href="/admin" className={linkRow}>管理</Link>
          )}
          <a href="/api/billing-portal" className={linkRow}>お支払い・解約</a>
          <a href="/api/logout" className={linkRow}>ログアウト</a>
        </nav>
      </section>
      </div>
    </aside>
  );
}

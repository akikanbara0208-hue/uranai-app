import { SISTER_APPS, appOffer, type SisterAppId } from "@/lib/sisterApps";

// 占いの結果のあと／トップの分類の下に出す、関連する姉妹アプリの紹介。
// 押すとLP（登録ページ）が新しいタブで開く
export function RelatedAppPanel({ appId, lead }: { appId: SisterAppId; lead: string }) {
  const app = SISTER_APPS[appId];
  return (
    <a
      href={app.href}
      target="_blank"
      rel="noopener"
      className="mt-10 flex gap-4 rounded-xl border border-yellow-500/40 bg-white/70 p-4 hover:border-yellow-500/70 transition"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={app.image} alt={app.hook} width={480} height={720} loading="lazy" className="w-24 sm:w-28 aspect-[2/3] object-cover object-[50%_75%] rounded-lg shrink-0" />
      <div className="flex flex-col min-w-0">
        <p className="text-[11px] text-purple-400 tracking-wider">あわせて読みたい</p>
        <p className="text-sm text-gray-700 leading-relaxed mt-1">{lead}</p>
        <p className="text-base font-bold gold-text mt-2">{app.name}</p>
        <p className="text-xs text-gray-500">{app.hook}</p>
        <p className="text-xs text-yellow-700 mt-1">{appOffer(appId)}</p>
        <span className="mt-3 self-start text-sm font-bold text-gray-900 rounded-full px-5 py-1.5 bg-gradient-to-r from-yellow-500 to-yellow-300">
          {app.cta} →
        </span>
      </div>
    </a>
  );
}

export function RelatedAppStrip({ appId, lead }: { appId: SisterAppId; lead: string }) {
  const app = SISTER_APPS[appId];
  return (
    <a
      href={app.href}
      target="_blank"
      rel="noopener"
      className="mt-4 flex items-center gap-3 rounded-lg border border-yellow-500/30 bg-white/60 px-3 py-2.5 hover:border-yellow-500/60 transition"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={app.image} alt="" width={40} height={40} loading="lazy" className="w-10 h-10 rounded object-cover object-[50%_65%] shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-600 leading-snug">{lead}</p>
        <p className="text-sm font-bold gold-text">
          {app.name}
          <span className="ml-2 text-[11px] font-normal text-yellow-700">{appOffer(appId)}</span>
        </p>
      </div>
      <span className="shrink-0 text-xs gold-text border border-yellow-500/50 rounded-full px-3 py-1 whitespace-nowrap">
        {app.cta} →
      </span>
    </a>
  );
}

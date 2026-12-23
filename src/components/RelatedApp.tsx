import { SISTER_APPS, type SisterAppId } from "@/lib/sisterApps";

// 占いの結果の下に出す、同じ系統の姉妹アプリの控えめな案内（1行）
export function RelatedAppNote({ appId, lead }: { appId: SisterAppId; lead: string }) {
  const app = SISTER_APPS[appId];
  return (
    <a
      href={app.href}
      target="_blank"
      rel="noopener"
      className="mt-10 flex items-center gap-3 rounded-lg border border-yellow-500/20 bg-white/50 px-3 py-2.5 hover:border-yellow-500/50 transition"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={app.image} alt="" width={32} height={32} loading="lazy" className="w-8 h-8 rounded object-cover object-[50%_65%] shrink-0" />
      <p className="flex-1 min-w-0 text-xs text-gray-600 leading-snug">{lead}</p>
      <span className="shrink-0 text-xs gold-text whitespace-nowrap">詳しく見る →</span>
    </a>
  );
}

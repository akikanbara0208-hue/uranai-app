// トップの左欄「お知らせ」に出す項目。新しいものを先頭に足す。空なら欄ごと出ない
export type SiteNotice = {
  date: string; // 例: "2026.12.23"
  text: string;
  href?: string; // 詳しいページがあれば
};

export const SITE_NOTICES: SiteNotice[] = [];

import Stripe from "stripe";

// 無料枠の新規受付は 2026-12-03 で終了（0＝新しく無料にしない）。
// それまでに無料で登録した人は plan=free のまま、ずっと無料で使える。
export const FREE_LIMIT = 0;
export const PRICE_JPY = 980;

export function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-06-24.dahlia",
  });
}

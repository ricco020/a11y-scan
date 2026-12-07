const API = "https://api.stripe.com/v1";
export const PROJECT = "a11y-scan";
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://a11y.vpnsmith.com";
export function priceFor(plan: string): string | undefined {
  return plan === "monitor" ? process.env.STRIPE_PRICE_MONITOR : process.env.STRIPE_PRICE_REPORT;
}
export async function createCheckout(plan: "report" | "monitor", scanId: string, locale: string) {
  const sk = process.env.STRIPE_SECRET_KEY; const price = priceFor(plan);
  if (!sk || !price) return null;
  const mode = plan === "monitor" ? "subscription" : "payment";
  const params: Record<string, string> = {
    mode, "line_items[0][price]": price, "line_items[0][quantity]": "1",
    "metadata[projet]": PROJECT, "metadata[plan]": plan, "metadata[scanId]": scanId,
    "allow_promotion_codes": "true",
    "billing_address_collection": "auto",
    "locale": ["de", "fr", "nl", "it", "es", "sv"].includes(locale) ? locale : "en",
    "success_url": `${SITE}/scan/${scanId}?paid=1&cs={CHECKOUT_SESSION_ID}`,
    "cancel_url": `${SITE}/${locale || "en"}`,
  };
  if (mode === "subscription") params["subscription_data[metadata][projet]"] = PROJECT;
  const body = new URLSearchParams(params).toString();
  const r = await fetch(API + "/checkout/sessions", {
    method: "POST", headers: { Authorization: "Bearer " + sk, "Content-Type": "application/x-www-form-urlencoded" }, body,
  });
  if (!r.ok) return null;
  const s = await r.json();
  return s.url as string;
}

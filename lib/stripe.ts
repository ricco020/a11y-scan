const API = "https://api.stripe.com/v1";
export const PROJECT = "a11y-scan";
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://a11y.vpnsmith.com";
export function priceFor(plan: string): string | undefined {
  if (plan === "pack") return process.env.STRIPE_PRICE_PACK;
  return plan === "monitor" ? process.env.STRIPE_PRICE_MONITOR : process.env.STRIPE_PRICE_REPORT;
}
const SUBMIT_TEXT: Record<string, { report: string; monitor: string; pack?: string }> = {
  en: { report: "Pay once, no subscription", monitor: "Start weekly monitoring, cancel anytime" },
  fr: { report: "Paiement unique, sans abonnement", monitor: "Lancer la surveillance hebdo, resilable a tout moment" },
  de: { report: "Einmalig zahlen, kein Abo", monitor: "Wocheliche Uberwachung starten, jederzeit kundbar" },
  nl: { report: "Eenmalig betalen, geen abonnement", monitor: "Wekelijkse controle starten, altijd opzegbaar" },
  it: { report: "Pagamento unico, nessun abbonamento", monitor: "Avvia il monitoraggio settimanale, annulla quando vuoi" },
  es: { report: "Pago unico, sin suscripcion", monitor: "Empezar vigilancia semanal, cancela cuando quieras" },
  sv: { report: "Engangsbetalning, inget abonnemang", monitor: "Starta veckoovervakning, sakt upp nar du vill" },
};
export async function createCheckout(plan: "report" | "monitor" | "pack", scanId: string, locale: string) {
  const sk = process.env.STRIPE_SECRET_KEY; const price = priceFor(plan);
  if (!sk || !price) return null;
  const mode = plan === "monitor" ? "subscription" : "payment";
  const loc = ["de", "fr", "nl", "it", "es", "sv"].includes(locale) ? locale : "en";
  const params: Record<string, string> = {
    mode, "line_items[0][price]": price, "line_items[0][quantity]": "1",
    "metadata[projet]": PROJECT, "metadata[plan]": plan, "metadata[scanId]": scanId,
    "billing_address_collection": "auto",
    "locale": loc,
    "custom_text[submit][message]": (SUBMIT_TEXT[loc] || SUBMIT_TEXT.en)[plan === "pack" ? "report" : plan] as string,
  };
  const pmts = mode === "subscription"
    ? ["card", "link", "klarna"]
    : ["card", "link", "klarna", "bancontact", "eps", "ideal", "p24", "mobilepay"];
  pmts.forEach((p, i) => { params[`payment_method_types[${i}]`] = p; });
  // Monitoring customers land on their private account, where weekly scans and cancellation live.
  params["success_url"] = mode === "subscription" ? `${SITE}/api/account/checkout-return?cs={CHECKOUT_SESSION_ID}` : `${SITE}/scan/${scanId}?paid=1&cs={CHECKOUT_SESSION_ID}`;
  params["cancel_url"] = `${SITE}/scan/${encodeURIComponent(scanId)}`;
  if (mode === "subscription") params["subscription_data[metadata][projet]"] = PROJECT;
  // B2B buyers (agencies, shops) need an invoice with their VAT number to expense the purchase.
  // Subscriptions already get a Stripe invoice each period; one-off payments need invoice_creation.
  params["tax_id_collection[enabled]"] = "true";
  if (mode === "payment") {
    params["invoice_creation[enabled]"] = "true";
    params["invoice_creation[invoice_data][footer]"] = "TVA non applicable, art. 293 B du CGI (VAT not applicable, French micro-enterprise).";
    params["invoice_creation[invoice_data][metadata][projet]"] = PROJECT;
  }
  const body = new URLSearchParams(params).toString();
  const r = await fetch(API + "/checkout/sessions", {
    method: "POST", headers: { Authorization: "Bearer " + sk, "Content-Type": "application/x-www-form-urlencoded" }, body,
  });
  if (!r.ok) return null;
  const s = await r.json();
  return s.url as string;
}

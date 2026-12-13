import ScanForm from "../../ScanForm";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Testa tillgänglighet på webbplats gratis (WCAG 2.2) | Site Access Check",
  description: "Testa webbplatsens tillgänglighet gratis: WCAG 2.2-skanning med axe-core i en riktig webbläsare, utan konto. Överträdelser efter allvarlighetsgrad, sedan fullständig rapport (49 EUR) eller veckovis övervakning.",
  alternates: { canonical: "https://siteaccesscheck.com/sv", languages: { "en": "https://siteaccesscheck.com/en","de": "https://siteaccesscheck.com/de","fr": "https://siteaccesscheck.com/fr","nl": "https://siteaccesscheck.com/nl","it": "https://siteaccesscheck.com/it","es": "https://siteaccesscheck.com/es","sv": "https://siteaccesscheck.com/sv", "x-default": "https://siteaccesscheck.com/en" } },
  openGraph: { title: "Testa tillgänglighet på webbplats gratis (WCAG 2.2) | Site Access Check", description: "Testa webbplatsens tillgänglighet gratis: WCAG 2.2-skanning med axe-core i en riktig webbläsare, utan konto. Överträdelser efter allvarlighetsgrad, sedan fullständig rapport (49 EUR) eller veckovis övervakning.", url: "https://siteaccesscheck.com/sv", siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
const t = {
  h1: "Gratis WCAG 2.2-tillganglighetsskanning av din webbplats",
  sub: "Automatiserad teknisk skanning med axe-core i en riktig webblasare. Inget konto behovs. Antal overtradelser per allvarlighetsgrad, sedan fullstandig rapport eller veckovis overvakning nar du vill.",
  scan: "Skanna min sajt gratis",
  scanning: "Skanning köas...",
  disc: "Automatiserad teknisk rapport. Tacker del av WCAG-kriterierna, ar inte juridisk radgivning.",
  p1h: "Fullstandig rapport - 49 EUR", p1: "Fullstandig WCAG 2.2-rapport for en URL: varje overtradelse, dess allvarlighetsgrad, berorda element och hur de atgardas. Levereras direkt efter betalning, med gellande lag i ditt land.",
  p2h: "Veckoovervakning - 19 EUR / manad / sajt", p2: "En ny skanning varje vecka med daterad historik, sa att du kan bevisa uppföljningen av atgarder (EAA / BFSG / ADA-bevis). Uppsagning nar som helst.",
  p3h: "Erbjudande for byraer", p3: "White-label-overvakning och rapporter for flera kundsajter. Kontakta oss for offert.",
  laws: "Tillganglighetslagar per land (EAA, BFSG, ADA...)",
  legal: "Juridisk information, villkor och integritet",
};
export default function SV() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | SV | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>{t.h1}</h1>
      <p>{t.sub}</p>
      <div className="card"><ScanForm locale="sv" t={t} /></div>
      <p><em>{t.disc}</em></p>
      <div className="card"><h2>{t.p1h}</h2><p>{t.p1}</p></div>
      <div className="card"><h2>{t.p2h}</h2><p>{t.p2}</p></div>
      <div className="card"><h2>{t.p3h}</h2><p>{t.p3}</p></div>
      <p><a href="/sv/tillganglighetsredogorelse-generator">Generator för tillgänglighetsredogörelse (gratis)</a> | <a href="/sv/laws">{t.laws}</a> | <a href="/sv/legal">{t.legal}</a></p>
    </div>
  );
}

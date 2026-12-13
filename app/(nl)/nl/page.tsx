import ScanForm from "../../ScanForm";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Toegankelijkheid website testen gratis (WCAG 2.2) | Site Access Check",
  description: "Test de toegankelijkheid van uw website gratis: WCAG 2.2-scan met axe-core in een echte browser, zonder account. Overtredingen per ernst, daarna volledig rapport (49 EUR) of wekelijkse monitoring.",
  alternates: { canonical: "https://siteaccesscheck.com/nl", languages: { "en": "https://siteaccesscheck.com/en","de": "https://siteaccesscheck.com/de","fr": "https://siteaccesscheck.com/fr","nl": "https://siteaccesscheck.com/nl","it": "https://siteaccesscheck.com/it","es": "https://siteaccesscheck.com/es","sv": "https://siteaccesscheck.com/sv", "x-default": "https://siteaccesscheck.com/en" } },
  openGraph: { title: "Toegankelijkheid website testen gratis (WCAG 2.2) | Site Access Check", description: "Test de toegankelijkheid van uw website gratis: WCAG 2.2-scan met axe-core in een echte browser, zonder account. Overtredingen per ernst, daarna volledig rapport (49 EUR) of wekelijkse monitoring.", url: "https://siteaccesscheck.com/nl", siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
const t = {
  h1: "Gratis WCAG 2.2-toegankelijkheidsscan van uw website",
  sub: "Geautomatiseerde technische scan met axe-core in een echte browser. Geen account nodig. Aantal overtredingen per ernst, daarna het volledige rapport of wekelijkse monitoring wanneer u wilt.",
  scan: "Scan mijn site gratis",
  scanning: "Scan in wachtrij...",
  disc: "Geautomatiseerd technisch rapport. Dekt een deel van de WCAG-criteria, is geen juridisch advies.",
  p1h: "Volledig rapport - 49 EUR", p1: "Volledig WCAG 2.2-rapport voor een URL: elke overtreding, de ernst, de betrokken elementen en hoe u ze oplost. Direct na betaling geleverd, met de wet die in uw land geldt.",
  p2h: "Wekelijkse monitoring - 19 EUR / maand / site", p2: "Elke week een nieuwe scan met een gedateerde historie, om de opvolging van fixes aan te tonen (EAA / BFSG / ADA bewijs). Altijd opzegbaar.",
  p3h: "Aanbod voor bureaus", p3: "White-label monitoring en rapporten voor meerdere klantensites. Neem contact op voor een offerte.",
  laws: "Toegankelijkheidswetgeving per land (EAA, BFSG, ADA...)",
  legal: "Impressum, voorwaarden en privacy",
};
export default function NL() {
  return (
    <div>
      <p><a href="/fr">FR</a> | NL | <a href="/it">IT</a> | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>{t.h1}</h1>
      <p>{t.sub}</p>
      <div className="card"><ScanForm locale="nl" t={t} /></div>
      <p><em>{t.disc}</em></p>
      <div className="card"><h2>{t.p1h}</h2><p>{t.p1}</p></div>
      <div className="card"><h2>{t.p2h}</h2><p>{t.p2}</p></div>
      <div className="card"><h2>{t.p3h}</h2><p>{t.p3}</p></div>
      <p><a href="/nl/toegankelijkheidsverklaring-generator">Toegankelijkheidsverklaring generator (gratis)</a> | <a href="/nl/laws">{t.laws}</a> | <a href="/nl/legal">{t.legal}</a></p>
    </div>
  );
}

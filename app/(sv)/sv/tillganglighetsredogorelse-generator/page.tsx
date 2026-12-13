import type { Metadata } from "next";
import StatementGen from "../../../StatementGen";
const U = "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator";
export const metadata: Metadata = {
  title: "Tillgänglighetsredogörelse generator gratis (WCAG 2.2, EAA) | Site Access Check",
  description: "Skapa din webbplats tillgänglighetsredogörelse som text eller HTML, med bristerna ifyllda från en riktig WCAG 2.2-skanning av din sida. Gratis, utan konto.",
  alternates: { canonical: U, languages: {"en": "https://siteaccesscheck.com/en/accessibility-statement-generator", "fr": "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite", "de": "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator", "nl": "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator", "it": "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita", "es": "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad", "sv": "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator", "x-default": "https://siteaccesscheck.com/en/accessibility-statement-generator"} },
  openGraph: { title: "Generator för tillgänglighetsredogörelse gratis", url: U, siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
export default function Page() {
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48, maxWidth: 820 }}>
      <p><a href="/sv">Site Access Check</a> | <a href="/en/accessibility-statement-generator">EN</a> | <a href="/fr/generateur-declaration-accessibilite">FR</a> | <a href="/de/barrierefreiheitserklaerung-generator">DE</a> | <a href="/nl/toegankelijkheidsverklaring-generator">NL</a> | <a href="/it/generatore-dichiarazione-accessibilita">IT</a> | <a href="/es/generador-declaracion-accesibilidad">ES</a></p>
      <h1>Generator för tillgänglighetsredogörelse (gratis)</h1>
      <p>Fyll i fem fält och kopiera en färdig redogörelse (text eller HTML). Har du skannat din sida här, klistra in skanningslänken: reglerna som din sida bryter mot listas som innehåll som inte är tillgängligt, med allvarlighet och antal element, i stället för ett tomt avsnitt.</p>
      <p><a className="btn" href="/sv">Skanna min sida först (gratis)</a></p>
      <div className="card"><StatementGen locale="sv" /></div>
      <div className="card">
        <h2>Vad en tillgänglighetsredogörelse ska innehålla</h2>
        <p>W3C:s modell och den i EU:s webbtillgänglighetsdirektiv har samma kärna: tillämplig standard (WCAG 2.2 AA, övertagen i EN 301 549), överensstämmelse, innehåll som inte är tillgängligt med skäl, en kontakt för att anmäla brister samt datum och metod för bedömningen. Med European Accessibility Act (tillämplig sedan 28 juni 2025) ska berörda tjänster också beskriva hur de uppfyller tillgänglighetskraven.</p>
        <h2>Varför listan över brister räknas</h2>
        <p>En redogörelse som säger 'delvis förenlig' utan att nämna någon brist är det vanligaste hålet. Den automatiska skanningen hittar de tekniska bristerna (kontrast, saknade etiketter, bildalternativ, ARIA-fel). Den täcker inte allt: tangentbordsnavigering, skärmläsare och begripligt innehåll kräver manuell kontroll.</p>
        <p>Behöver du varje felaktigt element med plats och rättning? <a href="/sv">Fullständig rapport, 49 EUR</a>. Behöver du visa uppföljning över tid? Veckovis övervakning, 19 EUR per månad och webbplats. Lagar per land: <a href="/sv/laws">EAA, BFSG, ADA</a>.</p>
      </div>
    </div>
  );
}

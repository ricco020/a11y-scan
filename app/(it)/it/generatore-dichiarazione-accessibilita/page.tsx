import type { Metadata } from "next";
import StatementGen from "../../../StatementGen";
const U = "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita";
export const metadata: Metadata = {
  title: "Generatore dichiarazione di accessibilità gratuito (WCAG 2.2, EAA) | Site Access Check",
  description: "Genera la dichiarazione di accessibilità del tuo sito in testo o HTML, con le non conformità compilate da una vera scansione WCAG 2.2 della tua pagina. Gratis, senza account.",
  alternates: { canonical: U, languages: {"en": "https://siteaccesscheck.com/en/accessibility-statement-generator", "fr": "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite", "de": "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator", "nl": "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator", "it": "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita", "es": "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad", "sv": "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator", "x-default": "https://siteaccesscheck.com/en/accessibility-statement-generator"} },
  openGraph: { title: "Generatore di dichiarazione di accessibilità gratuito", url: U, siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
export default function Page() {
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48, maxWidth: 820 }}>
      <p><a href="/it">Site Access Check</a> | <a href="/en/accessibility-statement-generator">EN</a> | <a href="/fr/generateur-declaration-accessibilite">FR</a> | <a href="/de/barrierefreiheitserklaerung-generator">DE</a> | <a href="/nl/toegankelijkheidsverklaring-generator">NL</a> | <a href="/es/generador-declaracion-accesibilidad">ES</a> | <a href="/sv/tillganglighetsredogorelse-generator">SV</a></p>
      <h1>Generatore di dichiarazione di accessibilità (gratuito)</h1>
      <p>Compila cinque campi e copia una dichiarazione pronta (testo o HTML). Se hai scansionato la tua pagina qui, incolla il link della scansione: le regole violate dalla tua pagina compaiono come contenuti non accessibili, con gravità e numero di elementi, invece di una sezione vuota da scrivere.</p>
      <p><a className="btn" href="/it">Prima scansiona la mia pagina (gratis)</a></p>
      <div className="card"><StatementGen locale="it" /></div>
      <div className="card">
        <h2>Cosa deve contenere una dichiarazione di accessibilità</h2>
        <p>Il modello W3C e quello della direttiva europea sui siti pubblici condividono la stessa base: lo standard di riferimento (WCAG 2.2 AA, ripreso dalla norma EN 301 549), lo stato di conformità, i contenuti non accessibili con il motivo, un contatto per segnalare un difetto, la data e il metodo di valutazione. Con lo European Accessibility Act (applicabile dal 28 giugno 2025, in Italia recepito dal D.Lgs. 82/2022), i servizi interessati devono anche descrivere come rispettano i requisiti di accessibilità. Gli enti pubblici italiani seguono il modello AgID.</p>
        <h2>Perché conta l'elenco delle non conformità</h2>
        <p>Una dichiarazione «parzialmente conforme» che non nomina alcun difetto è la lacuna più frequente. La scansione automatica trova i difetti tecnici (contrasto, etichette mancanti, alternative alle immagini, errori ARIA). Non copre tutto: navigazione da tastiera, screen reader e chiarezza dei contenuti richiedono una verifica manuale.</p>
        <p>Ti serve ogni elemento in errore con posizione e correzione? <a href="/it">Rapporto completo, 49 EUR</a>. Devi dimostrare il monitoraggio nel tempo? Monitoraggio settimanale, 19 EUR al mese per sito. Leggi per paese: <a href="/it/laws">EAA, BFSG, ADA</a>.</p>
      </div>
    </div>
  );
}

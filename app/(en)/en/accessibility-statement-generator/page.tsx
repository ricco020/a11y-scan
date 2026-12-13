import type { Metadata } from "next";
import StatementGen from "../../../StatementGen";
const U = "https://siteaccesscheck.com/en/accessibility-statement-generator";
const F = "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite";
export const metadata: Metadata = {
  title: "Free accessibility statement generator (WCAG 2.2, EAA) | Site Access Check",
  description: "Generate a website accessibility statement in plain text or HTML, with the known issues filled in from a real automated WCAG 2.2 scan of your page. Free, no account.",
  alternates: { canonical: U, languages: {"en": "https://siteaccesscheck.com/en/accessibility-statement-generator", "fr": "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite", "de": "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator", "nl": "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator", "it": "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita", "es": "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad", "sv": "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator", "x-default": "https://siteaccesscheck.com/en/accessibility-statement-generator"} },
  openGraph: { title: "Free accessibility statement generator (WCAG 2.2, EAA)", url: U, siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
export default function Page() {
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48, maxWidth: 820 }}>
      <p><a href="/en">Site Access Check</a> | <a href="/fr/generateur-declaration-accessibilite">FR</a></p>
      <h1>Free accessibility statement generator</h1>
      <p>Fill in five fields and copy a ready statement (text or HTML). If you scanned your page on this site, paste the scan link: the rules your page fails are listed as known limitations, with their severity and number of elements, instead of a blank section to write by hand.</p>
      <p><a className="btn" href="/en">Scan my page first (free)</a></p>
      <div className="card"><StatementGen locale="en" /></div>
      <div className="card">
        <h2>What a statement should contain</h2>
        <p>The W3C model and the EU Web Accessibility Directive model share the same core: the standard you target (WCAG 2.2 AA, which EN 301 549 references), your conformance status, the content that is not accessible and why, a contact to report barriers, and the date and method of the assessment. Under the European Accessibility Act (in force since 28 June 2025), services in scope must also publish how they meet the accessibility requirements.</p>
        <h2>Why the known-issues list matters</h2>
        <p>A statement that says "partially conformant" without naming the issues is the most common gap. The automated scan finds the technical failures (contrast, missing labels, image alternatives, ARIA errors). It does not cover everything: keyboard use, screen reader flow and content clarity still need a manual check.</p>
        <p>Need every failing element with its location and fix? <a href="/en">Full report, 49 EUR</a>. Need to prove follow-up over time? Weekly monitoring, 19 EUR per month per site. Rules by country: <a href="/en/laws">EAA, BFSG, ADA</a>.</p>
      </div>
    </div>
  );
}

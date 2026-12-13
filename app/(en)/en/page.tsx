import ScanForm from "../../ScanForm";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Free website accessibility checker (WCAG 2.2) | Site Access Check",
  description: "Check your website accessibility for free: WCAG 2.2 scan with axe-core in a real browser, no account. Violations by severity, then full report (49 EUR) or weekly monitoring for EAA and ADA.",
  alternates: { canonical: "https://siteaccesscheck.com/en", languages: { "en": "https://siteaccesscheck.com/en","de": "https://siteaccesscheck.com/de","fr": "https://siteaccesscheck.com/fr","nl": "https://siteaccesscheck.com/nl","it": "https://siteaccesscheck.com/it","es": "https://siteaccesscheck.com/es","sv": "https://siteaccesscheck.com/sv", "x-default": "https://siteaccesscheck.com/en" } },
  openGraph: { title: "Free website accessibility checker (WCAG 2.2) | Site Access Check", description: "Check your website accessibility for free: WCAG 2.2 scan with axe-core in a real browser, no account. Violations by severity, then full report (49 EUR) or weekly monitoring for EAA and ADA.", url: "https://siteaccesscheck.com/en", siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
const t = {
  h1: "Free WCAG 2.2 accessibility scan of your website",
  sub: "Automated technical scan with axe-core in a real browser. No account needed. Get the number of violations by severity, then the full report or weekly monitoring when you are ready.",
  scan: "Scan my site free",
  scanning: "Scan queued...",
  disc: "Automated technical report. It covers part of the WCAG criteria and is not legal advice.",
  p1h: "Full report - 49 EUR", p1: "Complete WCAG 2.2 report for one URL: every violation, its severity, the failing elements and how to fix them. Delivered immediately after payment, with the applicable law for your country.",
  p2h: "Weekly monitoring - 19 EUR / month / site", p2: "A fresh scan every week with a dated history, so you can prove the follow-up of fixes (EAA / BFSG / ADA evidence trail). Cancel anytime.",
  p3h: "Agency offer", p3: "White-label multi-site monitoring and reports for your clients. Contact us for a quote.",
  laws: "Accessibility laws by country (EAA, BFSG, ADA...)",
  legal: "Legal notice, terms and privacy",
};
export default function En() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | EN</p>
      <h1>{t.h1}</h1>
      <p>{t.sub}</p>
      <div className="card"><ScanForm locale="en" t={t} /></div>
      <p><em>{t.disc}</em></p>
      <div className="card"><h2>{t.p1h}</h2><p>{t.p1}</p></div>
      <div className="card"><h2>{t.p2h}</h2><p>{t.p2}</p></div>
      <div className="card"><h2>{t.p3h}</h2><p>{t.p3}</p></div>
      <div className="card"><h2>For AI agents (MCP)</h2><p>Remote MCP server at <code>https://siteaccesscheck.com/mcp</code> (Streamable HTTP, same free quota as this page). Claude Code: <code>claude mcp add --transport http a11y https://siteaccesscheck.com/mcp</code>. Tool definitions and endpoint health: <a href="https://glama.ai/mcp/connectors/com.siteaccesscheck/a11y-scan">Glama MCP connector listing</a>.</p></div>
      <p><a href="/en/accessibility-statement-generator">Free accessibility statement generator</a> | <a href="/en/laws">{t.laws}</a> | <a href="/en/legal">{t.legal}</a></p>
    </div>
  );
}

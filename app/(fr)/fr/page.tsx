import ScanForm from "../../ScanForm";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Test accessibilité site web gratuit (WCAG 2.2, RGAA) | Site Access Check",
  description: "Testez gratuitement l'accessibilité de votre site web : scan WCAG 2.2 avec axe-core dans un vrai navigateur, sans compte. Violations par gravité, puis rapport complet (49 EUR) ou surveillance hebdomadaire.",
  alternates: { canonical: "https://siteaccesscheck.com/fr", languages: { "en": "https://siteaccesscheck.com/en","de": "https://siteaccesscheck.com/de","fr": "https://siteaccesscheck.com/fr","nl": "https://siteaccesscheck.com/nl","it": "https://siteaccesscheck.com/it","es": "https://siteaccesscheck.com/es","sv": "https://siteaccesscheck.com/sv", "x-default": "https://siteaccesscheck.com/en" } },
  openGraph: { title: "Test accessibilité site web gratuit (WCAG 2.2, RGAA) | Site Access Check", description: "Testez gratuitement l'accessibilité de votre site web : scan WCAG 2.2 avec axe-core dans un vrai navigateur, sans compte. Violations par gravité, puis rapport complet (49 EUR) ou surveillance hebdomadaire.", url: "https://siteaccesscheck.com/fr", siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
const t = {
  h1: "Scan gratuit de l'accessibilite WCAG 2.2 de votre site",
  sub: "Scan technique automatise avec axe-core dans un vrai navigateur. Sans compte. Nombre de violations par gravite, puis rapport complet ou surveillance hebdomadaire quand vous le souhaitez.",
  scan: "Scanner mon site gratuitement",
  scanning: "Scan en file d'attente...",
  disc: "Rapport technique automatise. Couvre une partie des criteres WCAG, n'est pas un avis juridique.",
  p1h: "Rapport complet - 49 EUR", p1: "Rapport WCAG 2.2 complet pour une URL : chaque violation, sa gravite, les elements en cause et comment les corriger. Livre immediatement apres paiement, avec la loi applicable a votre pays.",
  p2h: "Surveillance hebdomadaire - 19 EUR / mois / site", p2: "Un nouveau scan chaque semaine avec un historique date, pour prouver le suivi des corrections (preuve EAA / BFSG / ADA). Resiliable a tout moment.",
  p3h: "Offre agences", p3: "Surveillance et rapports multi-sites en marque blanche pour vos clients. Contactez-nous pour un devis.",
  laws: "Lois sur l'accessibilite par pays (EAA, BFSG, ADA...)",
  legal: "Mentions legales, CGV et confidentialite",
};
export default function FR() {
  return (
    <div>
      <p>FR | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>{t.h1}</h1>
      <p>{t.sub}</p>
      <div className="card"><ScanForm locale="fr" t={t} /></div>
      <p><em>{t.disc}</em></p>
      <div className="card"><h2>{t.p1h}</h2><p>{t.p1}</p></div>
      <div className="card"><h2>{t.p2h}</h2><p>{t.p2}</p></div>
      <div className="card"><h2>{t.p3h}</h2><p>{t.p3}</p></div>
      <p><a href="/fr/generateur-declaration-accessibilite">Générateur de déclaration d'accessibilité gratuit</a> | <a href="/fr/laws">{t.laws}</a> | <a href="/fr/legal">{t.legal}</a></p>
    </div>
  );
}

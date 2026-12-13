import type { Metadata } from "next";
import StatementGen from "../../../StatementGen";
const U = "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite";
const E_ = "https://siteaccesscheck.com/en/accessibility-statement-generator";
export const metadata: Metadata = {
  title: "Générateur de déclaration d'accessibilité gratuit (WCAG 2.2, EAA) | Site Access Check",
  description: "Générez la déclaration d'accessibilité de votre site en texte ou en HTML, avec les non-conformités remplies à partir d'un vrai scan WCAG 2.2 de votre page. Gratuit, sans compte.",
  alternates: { canonical: U, languages: {"en": "https://siteaccesscheck.com/en/accessibility-statement-generator", "fr": "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite", "de": "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator", "nl": "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator", "it": "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita", "es": "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad", "sv": "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator", "x-default": "https://siteaccesscheck.com/en/accessibility-statement-generator"} },
  openGraph: { title: "Générateur de déclaration d'accessibilité gratuit", url: U, siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
export default function Page() {
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48, maxWidth: 820 }}>
      <p><a href="/fr">Site Access Check</a> | <a href="/en/accessibility-statement-generator">EN</a></p>
      <h1>Générateur de déclaration d'accessibilité gratuit</h1>
      <p>Remplissez cinq champs et copiez une déclaration prête (texte ou HTML). Si vous avez scanné votre page ici, collez le lien du scan : les règles non respectées par votre page sont listées comme contenus non accessibles, avec leur gravité et le nombre d'éléments, au lieu d'une section vide à rédiger.</p>
      <p><a className="btn" href="/fr">Scanner ma page d'abord (gratuit)</a></p>
      <div className="card"><StatementGen locale="fr" /></div>
      <div className="card">
        <h2>Ce que doit contenir une déclaration</h2>
        <p>Le modèle du W3C et celui de la directive européenne sur l'accessibilité des sites publics partagent le même socle : le référentiel visé (WCAG 2.2 AA, repris par la norme EN 301 549), l'état de conformité, les contenus non accessibles et leur raison, un contact pour signaler un défaut, la date et la méthode d'évaluation. Avec l'European Accessibility Act (en vigueur depuis le 28 juin 2025), les services concernés publient aussi la façon dont ils respectent les exigences d'accessibilité. Les organismes publics français suivent le modèle de déclaration du RGAA.</p>
        <h2>Pourquoi la liste des non-conformités compte</h2>
        <p>Une déclaration « partiellement conforme » qui ne nomme aucun défaut est le manque le plus fréquent. Le scan automatisé trouve les défauts techniques (contraste, libellés manquants, alternatives d'images, erreurs ARIA). Il ne couvre pas tout : navigation au clavier, lecteur d'écran et clarté des contenus demandent une vérification manuelle.</p>
        <p>Besoin de chaque élément en échec avec son emplacement et sa correction ? <a href="/fr">Rapport complet, 49 EUR</a>. Besoin de prouver le suivi dans le temps ? Surveillance hebdomadaire, 19 EUR par mois et par site. Lois par pays : <a href="/fr/laws">EAA, BFSG, ADA</a>.</p>
      </div>
    </div>
  );
}

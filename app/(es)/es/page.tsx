import ScanForm from "../../ScanForm";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Test de accesibilidad web gratis (WCAG 2.2) | Site Access Check",
  description: "Haz un test de accesibilidad web gratis: análisis WCAG 2.2 con axe-core en un navegador real, sin cuenta. Infracciones por gravedad, luego informe completo (49 EUR) o monitorización semanal.",
  alternates: { canonical: "https://siteaccesscheck.com/es", languages: { "en": "https://siteaccesscheck.com/en","de": "https://siteaccesscheck.com/de","fr": "https://siteaccesscheck.com/fr","nl": "https://siteaccesscheck.com/nl","it": "https://siteaccesscheck.com/it","es": "https://siteaccesscheck.com/es","sv": "https://siteaccesscheck.com/sv", "x-default": "https://siteaccesscheck.com/en" } },
  openGraph: { title: "Test de accesibilidad web gratis (WCAG 2.2) | Site Access Check", description: "Haz un test de accesibilidad web gratis: análisis WCAG 2.2 con axe-core en un navegador real, sin cuenta. Infracciones por gravedad, luego informe completo (49 EUR) o monitorización semanal.", url: "https://siteaccesscheck.com/es", siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
const t = {
  h1: "Escaneo gratuito de accesibilidad WCAG 2.2 de tu web",
  sub: "Escaneo tecnico automatizado con axe-core en un navegador real. Sin cuenta. Numero de infracciones por gravedad, luego el informe completo o la monitorizacion semanal cuando quieras.",
  scan: "Escanear mi sitio gratis",
  scanning: "Escaneo en cola...",
  disc: "Informe tecnico automatizado. Cubre parte de los criterios WCAG, no es asesoramiento legal.",
  p1h: "Informe completo - 49 EUR", p1: "Informe WCAG 2.2 completo de una URL: cada infraccion, su gravedad, los elementos afectados y como corregirlos. Entregado inmediatamente tras el pago, con la ley aplicable a tu pais.",
  p2h: "Monitorizacion semanal - 19 EUR / mes / sitio", p2: "Un escaneo nuevo cada semana con historial fechado, para acreditar el seguimiento de las correcciones (prueba EAA / BFSG / ADA). Cancelable en cualquier momento.",
  p3h: "Oferta para agencias", p3: "Monitorizacion e informes multisitio en marca blanca para tus clientes. Contactanos para un presupuesto.",
  laws: "Leyes de accesibilidad por pais (EAA, BFSG, ADA...)",
  legal: "Aviso legal, condiciones y privacidad",
};
export default function ES() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | <a href="/it">IT</a> | ES | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>{t.h1}</h1>
      <p>{t.sub}</p>
      <div className="card"><ScanForm locale="es" t={t} /></div>
      <p><em>{t.disc}</em></p>
      <div className="card"><h2>{t.p1h}</h2><p>{t.p1}</p></div>
      <div className="card"><h2>{t.p2h}</h2><p>{t.p2}</p></div>
      <div className="card"><h2>{t.p3h}</h2><p>{t.p3}</p></div>
      <p><a href="/es/generador-declaracion-accesibilidad">Generador de declaración de accesibilidad (gratis)</a> | <a href="/es/laws">{t.laws}</a> | <a href="/es/legal">{t.legal}</a></p>
    </div>
  );
}

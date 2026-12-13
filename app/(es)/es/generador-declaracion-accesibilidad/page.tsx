import type { Metadata } from "next";
import StatementGen from "../../../StatementGen";
const U = "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad";
export const metadata: Metadata = {
  title: "Generador de declaración de accesibilidad gratis (WCAG 2.2, EAA) | Site Access Check",
  description: "Genere la declaración de accesibilidad de su sitio en texto o HTML, con las no conformidades rellenadas desde un análisis WCAG 2.2 real de su página. Gratis, sin cuenta.",
  alternates: { canonical: U, languages: {"en": "https://siteaccesscheck.com/en/accessibility-statement-generator", "fr": "https://siteaccesscheck.com/fr/generateur-declaration-accessibilite", "de": "https://siteaccesscheck.com/de/barrierefreiheitserklaerung-generator", "nl": "https://siteaccesscheck.com/nl/toegankelijkheidsverklaring-generator", "it": "https://siteaccesscheck.com/it/generatore-dichiarazione-accessibilita", "es": "https://siteaccesscheck.com/es/generador-declaracion-accesibilidad", "sv": "https://siteaccesscheck.com/sv/tillganglighetsredogorelse-generator", "x-default": "https://siteaccesscheck.com/en/accessibility-statement-generator"} },
  openGraph: { title: "Generador de declaración de accesibilidad gratis", url: U, siteName: "Site Access Check", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};
export default function Page() {
  return (
    <div className="wrap" style={{ paddingTop: 24, paddingBottom: 48, maxWidth: 820 }}>
      <p><a href="/es">Site Access Check</a> | <a href="/en/accessibility-statement-generator">EN</a> | <a href="/fr/generateur-declaration-accessibilite">FR</a> | <a href="/de/barrierefreiheitserklaerung-generator">DE</a> | <a href="/nl/toegankelijkheidsverklaring-generator">NL</a> | <a href="/it/generatore-dichiarazione-accessibilita">IT</a> | <a href="/sv/tillganglighetsredogorelse-generator">SV</a></p>
      <h1>Generador de declaración de accesibilidad (gratis)</h1>
      <p>Rellene cinco campos y copie una declaración lista (texto o HTML). Si ha analizado su página aquí, pegue el enlace del análisis: las reglas que incumple su página se listan como contenido no accesible, con su gravedad y número de elementos, en lugar de una sección vacía.</p>
      <p><a className="btn" href="/es">Primero analizar mi página (gratis)</a></p>
      <div className="card"><StatementGen locale="es" /></div>
      <div className="card">
        <h2>Qué debe contener una declaración de accesibilidad</h2>
        <p>El modelo del W3C y el de la directiva europea sobre sitios públicos comparten la misma base: la norma de referencia (WCAG 2.2 AA, recogida en EN 301 549), el estado de conformidad, el contenido no accesible con su motivo, un contacto para notificar un fallo, la fecha y el método de evaluación. Con la European Accessibility Act (aplicable desde el 28 de junio de 2025, en España mediante la Ley 11/2023), los servicios afectados también deben describir cómo cumplen los requisitos de accesibilidad.</p>
        <h2>Por qué importa la lista de no conformidades</h2>
        <p>Una declaración «parcialmente conforme» que no nombra ningún fallo es la carencia más habitual. El análisis automático encuentra los fallos técnicos (contraste, etiquetas ausentes, alternativas de imagen, errores ARIA). No cubre todo: la navegación con teclado, el lector de pantalla y la claridad del contenido exigen revisión manual.</p>
        <p>¿Necesita cada elemento fallido con su ubicación y corrección? <a href="/es">Informe completo, 49 EUR</a>. ¿Necesita demostrar el seguimiento en el tiempo? Monitorización semanal, 19 EUR al mes por sitio. Leyes por país: <a href="/es/laws">EAA, BFSG, ADA</a>.</p>
      </div>
    </div>
  );
}

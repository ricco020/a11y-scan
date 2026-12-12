export default function LegalSV() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | <a href="/it">IT</a> | <a href="/es">ES</a> | SV | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>Juridisk information, kopvillkor och integritet</h1>
      <div className="card">
        <h2>Publisher</h2>
        <p>Eric LEROY, auto-entrepreneur (micro-enterprise)<br />
        18bis rue Bricka, 06160 Juan les Pins, France<br />
        SIRET 50452776300024<br />
        Contact: ads.ericgerard@gmail.com</p>
      </div>
      <div className="card">
        <h2>Terms of sale</h2>
        <p>Den gratis skanningen tillhandahalls i befintligt skick. Den fullstandiga rapporten (49 EUR, engangsbetalning) och veckoovervakningen (19 EUR/manad/sajt, alltid uppsagningsbar) saljs via Stripe Checkout. Moms ej tillämplig, art. 293 B i franska skattelagen (mikroföretag): det visade priset är slutpriset. Stripe utfärdar en PDF-faktura efter betalning. Rapporten ar en automatiserad teknisk rapport som tacker del av WCAG 2.2-kriterierna; den ar inte juridisk radgivning och garanterar inte din webbplats lagliga efterlevnad.</p>
      </div>
      <div className="card">
        <h2>Privacy</h2>
        <p>Vi sparar den skannade URL:en, skanningsresultatet och, efter ett kop, betalningsuppgifter som hanteras av Stripe (vi ser aldrig ditt kortnummer). Inga uppgifter saljs. Du kan begara radering via kontaktadressen ovan.</p>
      </div>
    </div>
  );
}

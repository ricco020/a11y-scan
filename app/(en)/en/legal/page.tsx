export default function LegalEn() {
  return (
    <div>
      <p><a href="/fr/legal">FR</a> | <a href="/nl/legal">NL</a> | <a href="/it/legal">IT</a> | <a href="/es/legal">ES</a> | <a href="/sv/legal">SV</a> | <a href="/de/legal">DE</a> | EN</p>
      <h1>Legal notice, terms of sale and privacy</h1>
      <div className="card">
        <h2>Publisher</h2>
        <p>Eric LEROY, auto-entrepreneur (micro-enterprise)<br />
        18bis rue Bricka, 06160 Juan les Pins, France<br />
        SIRET 50452776300024<br />
        Contact: ads.ericgerard@gmail.com</p>
      </div>
      <div className="card">
        <h2>Terms of sale</h2>
        <p>The free scan is provided as is. The full report (49 EUR, one-time) and the weekly monitoring (19 EUR/month/site, cancel anytime) are sold via Stripe Checkout. VAT not applicable, art. 293 B of the French General Tax Code (French micro-enterprise): the price shown is the price paid. A PDF invoice is issued by Stripe after payment. The report is an automated technical report covering part of the WCAG 2.2 criteria; it is not legal advice and does not guarantee legal compliance of your website.</p>
      </div>
      <div className="card">
        <h2>Privacy</h2>
        <p>We store the scanned URL, the scan result and, after a purchase, the payment details handled by Stripe (we never see your card number). No data is sold. You can ask for deletion at the contact address above.</p>
      </div>
    </div>
  );
}

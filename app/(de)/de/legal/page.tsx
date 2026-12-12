export default function LegalDe() {
  return (
    <div>
      <p><a href="/fr/legal">FR</a> | <a href="/nl/legal">NL</a> | <a href="/it/legal">IT</a> | <a href="/es/legal">ES</a> | <a href="/sv/legal">SV</a> | DE | <a href="/en/legal">EN</a></p>
      <h1>Impressum, Verkaufsbedingungen und Datenschutz</h1>
      <div className="card">
        <h2>Diensteanbieter</h2>
        <p>Eric LEROY, Auto-entrepreneur (Kleinstunternehmen)<br />
        18bis rue Bricka, 06160 Juan les Pins, Frankreich<br />
        SIRET 50452776300024<br />
        Kontakt: ads.ericgerard@gmail.com</p>
      </div>
      <div className="card">
        <h2>Verkaufsbedingungen</h2>
        <p>Der kostenlose Scan wird wie besehen bereitgestellt. Der vollstaendige Bericht (49 EUR, einmalig) und die woechentliche Ueberwachung (19 EUR/Monat/Seite, jederzeit kuendbar) werden ueber Stripe Checkout verkauft. Keine Umsatzsteuer gemäß Art. 293 B des französischen Steuergesetzbuchs (Kleinunternehmer): der angezeigte Preis ist der Endpreis. Nach der Zahlung stellt Stripe eine PDF-Rechnung aus. Der Bericht ist ein automatisierter technischer Bericht, der einen Teil der WCAG-2.2-Kriterien abdeckt; er ist keine Rechtsberatung und garantiert keine Gesetzeskonformitaet Ihrer Website.</p>
      </div>
      <div className="card">
        <h2>Datenschutz</h2>
        <p>Wir speichern die gescannte URL, das Scan-Ergebnis und nach einem Kauf die von Stripe verarbeiteten Zahlungsdaten (Ihre Kartennummer sehen wir nie). Keine Datenweitergabe. Loeschung auf Anfrage an die oben genannte Adresse.</p>
      </div>
    </div>
  );
}

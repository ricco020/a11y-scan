export default function LegalES() {
  return (
    <div>
      <p><a href="/fr">FR</a> | <a href="/nl">NL</a> | <a href="/it">IT</a> | ES | <a href="/sv">SV</a> | <a href="/de">DE</a> | <a href="/en">EN</a></p>
      <h1>Aviso legal, condiciones de venta y privacidad</h1>
      <div className="card">
        <h2>Publisher</h2>
        <p>Eric LEROY, auto-entrepreneur (micro-enterprise)<br />
        18bis rue Bricka, 06160 Juan les Pins, France<br />
        SIRET 50452776300024<br />
        Contact: ads.ericgerard@gmail.com</p>
      </div>
      <div className="card">
        <h2>Terms of sale</h2>
        <p>El escaneo gratuito se ofrece tal cual. El informe completo (49 EUR, pago unico) y la monitorizacion semanal (19 EUR/mes/sitio, cancelable en cualquier momento) se venden a traves de Stripe Checkout. IVA no aplicable, art. 293 B del Código General de Impuestos francés (microempresa): el precio mostrado es el precio final. Stripe emite una factura PDF tras el pago. El informe es un informe tecnico automatizado que cubre parte de los criterios WCAG 2.2; no es asesoramiento legal y no garantiza el cumplimiento legal de tu sitio.</p>
      </div>
      <div className="card">
        <h2>Privacy</h2>
        <p>Guardamos la URL escaneada, el resultado del escaneo y, tras una compra, los datos de pago gestionados por Stripe (nunca vemos tu numero de tarjeta). Ningun dato se vende. Puedes solicitar la supresion en la direccion de contacto indicada arriba.</p>
      </div>
    </div>
  );
}

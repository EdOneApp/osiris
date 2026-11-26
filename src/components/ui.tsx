import Link from "next/link";
export function Head({
  tag,
  title,
  text,
}: {
  tag: string;
  title: string;
  text: string;
}) {
  return (
    <section className="container page-head">
      <p className="eyebrow">{tag}</p>
      <h1>{title}</h1>
      <p className="lead">{text}</p>
    </section>
  );
}
export function CTA() {
  return (
    <section className="container cta">
      <span className="cta-mark">✳</span>
      <div>
        <p className="eyebrow">VOTRE PROCHAINE ÉTAPE</p>
        <h2>
          Moins de dispersion.
          <br />
          Plus de perspective.
        </h2>
        <p>Imaginons l’outil qui correspond à votre entreprise.</p>
      </div>
      <Link className="button orange" href="/contact">
        Parlons de votre activité
      </Link>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="container">
      <div className="footer-top">
        <div>
          <Link className="brand" href="/">
            <span className="brand-icon">✳</span>osiris.
          </Link>
          <p>
            L’entreprise, en clair.
            <br />
            Pensé pour les PME ivoiriennes.
          </p>
        </div>
        <div>
          <h3>Le produit</h3>
          {[
            ["Les interfaces", "produit"],
            ["Les modules", "modules"],
            ["La démo", "demo"],
            ["Le périmètre", "feuille-de-route"],
          ].map(([l, h]) => (
            <Link key={h} href={"/" + h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h3>Le projet</h3>
          {[
            ["Notre approche", "a-propos"],
            ["Accompagnement", "accompagnement"],
            ["Questions fréquentes", "aide"],
            ["Contact", "contact"],
          ].map(([l, h]) => (
            <Link key={h} href={"/" + h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h3>Une question ?</h3>
          <a href="mailto:danielguedegbe10027@gmail.com">Écrivez à Daniel</a>
          <a href="https://wa.me/2250748733365">WhatsApp</a>
          <Link href="https://guedegbe.com">Le portfolio</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Osiris · Présentation du projet</p>
        <Link href="/mentions-legales">Mentions légales</Link>
        <Link href="/confidentialite">Confidentialité</Link>
        <Link href="/credits">Crédits</Link>
      </div>
      <p className="fine">
        Données de démonstration fictives. Aucun paiement, document fiscal,
        inscription ou envoi automatique depuis cette vitrine. Le périmètre
        opérationnel reste à valider.
      </p>
    </footer>
  );
}

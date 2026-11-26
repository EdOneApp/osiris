import { Head, CTA } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Formules & accompagnement" };
export default function Page() {
  return (
    <>
      <Head
        tag="LE BON PÉRIMÈTRE AVANT LE BON PRIX"
        title="Une formule à construire autour de vous."
        text="Aucun abonnement n’est vendu sur cette vitrine. Les niveaux ci-dessous servent à préparer un échange sur vos besoins, sans tarif ni essai commercial engagé."
      />
      <section className="container section compact pricing-grid">
        {[
          {
            label: "Essentiel",
            title: "Un point de départ solide.",
            items: [
              "Catalogue et mouvements",
              "Ventes et caisse",
              "Lecture de l’activité",
            ],
          },
          {
            label: "Organisation",
            title: "Plusieurs équipes, un même fil.",
            items: [
              "Périmètre Essentiel",
              "Multi-boutiques à définir",
              "Rôles et processus à préciser",
            ],
          },
          {
            label: "Sur mesure",
            title: "Votre métier, dans le détail.",
            items: [
              "Flux spécifiques",
              "Intégrations à valider",
              "Accompagnement adapté",
            ],
          },
        ].map((p, i) => (
          <article key={p.label} className={i === 1 ? "featured-price" : ""}>
            <p className="eyebrow">{p.label}</p>
            <h3>{p.title}</h3>
            <strong>Sur devis</strong>
            <p>Périmètre et disponibilité à confirmer.</p>
            <ul>
              {p.items.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <Link className="button" href="/contact">
              Échanger sur mes besoins
            </Link>
          </article>
        ))}
      </section>
      <section className="container editorial section compact">
        <h2>Ce qui définit un déploiement.</h2>
        <p>
          Le nombre de boutiques, d’utilisateurs, de modules, les données à
          reprendre et les intégrations souhaitées. La discussion précède tout
          engagement.
        </p>
      </section>
      <CTA />
    </>
  );
}

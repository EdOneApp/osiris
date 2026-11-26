import { Head, CTA } from "@/components/ui";
import Dashboard from "@/components/Dashboard";
import POS from "@/components/POS";
export const metadata = { title: "D\u00e9monstration" };
export default function Page() {
  return (
    <>
      <Head
        tag="PRENEZ LE PRODUIT EN MAIN"
        title="Une idée claire. Un essai concret."
        text="Changez de vue, cherchez un produit puis préparez un panier. Tout fonctionne localement avec des données fictives, sans inscription ni paiement."
      />
      <section className="container section compact">
        <p className="eyebrow">LE TABLEAU DE BORD</p>
        <Dashboard />
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">LA CAISSE, À VOTRE RYTHME</p>
            <h2>
              Essayez une vente.
              <br />
              Pour voir.
            </h2>
          </div>
          <p>
            Ajoutez des articles, ajustez les quantités et préparez un
            récapitulatif. La simulation ne crée aucune facture.
          </p>
        </div>
        <POS />
      </section>
      <CTA />
    </>
  );
}

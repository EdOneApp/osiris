import { Head, CTA } from "@/components/ui";
export const metadata = { title: "Questions fr\u00e9quentes" };
export default function Page() {
  return (
    <>
      <Head
        tag="DES RÉPONSES CLAIRES"
        title="Le produit, sans zone floue."
        text="Ce que vous pouvez essayer sur ce site et ce qui reste à définir pour une application opérationnelle."
      />
      <section className="container faq">
        <details>
          <summary>Est-ce un ERP en production ?</summary>
          <p>
            Cette adresse est une vitrine du projet. Vous pouvez explorer les
            interfaces et une simulation locale. Aucune entreprise réelle n’est
            administrée depuis cette démonstration.
          </p>
        </details>
        <details>
          <summary>Puis-je encaisser un paiement ?</summary>
          <p>
            Non. Le panier calcule des montants fictifs et prépare un
            récapitulatif. Aucun opérateur de paiement n’est connecté.
          </p>
        </details>
        <details>
          <summary>Quelles fonctionnalités sont disponibles ici ?</summary>
          <p>
            Les onglets du tableau de bord, la recherche de produits, les
            calculs de panier et le filtre des priorités fonctionnent
            localement. Les autres fonctions décrivent le périmètre proposé.
          </p>
        </details>
        <details>
          <summary>
            Les connecteurs FNE et Mobile Money sont-ils actifs ?
          </summary>
          <p>
            Non. Ce sont des intégrations envisagées, à valider techniquement et
            selon les exigences applicables avant mise en service.
          </p>
        </details>
        <details>
          <summary>Les données sont-elles conservées ?</summary>
          <p>
            Les sélections de la démo restent en mémoire pendant la navigation.
            Le site ne crée pas de compte et ne stocke pas de données métier.
          </p>
        </details>
        <details>
          <summary>La solution fonctionne-t-elle hors ligne ?</summary>
          <p>
            Le fonctionnement hors ligne et la synchronisation font partie des
            évolutions à développer. Ils ne sont pas activés dans cette vitrine.
          </p>
        </details>
        <details>
          <summary>Comment discuter de mon entreprise ?</summary>
          <p>
            La page contact permet de préparer un message WhatsApp pour Daniel
            Guedegbe. Vous pouvez aussi lui écrire par email.
          </p>
        </details>
      </section>
      <CTA />
    </>
  );
}

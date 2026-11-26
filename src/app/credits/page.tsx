import { Head } from "@/components/ui";
export const metadata = { title: "Cr\u00e9dits & m\u00e9dias" };
export default function Page() {
  return (
    <>
      <Head
        tag="LES ÉLÉMENTS DU PROJET"
        title="Des images au service du produit."
        text="Origine des visuels et nature des exemples utilisés sur cette vitrine."
      />
      <section className="container editorial section compact">
        <h2>Une scène de commerce illustrative.</h2>
        <p>
          Le visuel de boutique a été créé avec l’outil de génération d’images
          intégré. Les personnes et l’entreprise sont fictives. Il ne s’agit ni
          d’une photographie documentaire ni d’un témoignage client.
        </p>
        <h3>Des interfaces originales.</h3>
        <p>
          Tableau de bord, caisse, vue mobile, illustrations et GIF ont été
          conçus en code pour cette présentation. Les chiffres, documents,
          références et noms d’entreprise sont des données de démonstration.
        </p>
        <h3>Un périmètre issu du brief.</h3>
        <p>
          Les modules et priorités reprennent le document de travail fourni par
          le porteur du projet. Ils ne constituent pas une liste de
          fonctionnalités livrées ni une certification fiscale ou comptable.
        </p>
      </section>
    </>
  );
}

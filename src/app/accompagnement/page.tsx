import { Head, CTA } from "@/components/ui";
export const metadata = { title: "Accompagnement" };
export default function Page() {
  return (
    <>
      <Head
        tag="D’ABORD COMPRENDRE VOTRE QUOTIDIEN"
        title="Un outil métier se prépare sur le terrain."
        text="Un parcours de cadrage proposé pour passer d’un besoin à un périmètre concret, puis à une mise en service validée."
      />
      <section className="container section compact method-list">
        {[
          {
            title: "Comprendre les opérations",
            text: "Identifier les sites, les personnes, les produits, les unités et les exceptions.",
          },
          {
            title: "Définir le socle utile",
            text: "Prioriser les parcours essentiels et distinguer les évolutions des prérequis.",
          },
          {
            title: "Préparer et vérifier les données",
            text: "Structurer les références, les clients et les soldes, puis valider une reprise avec l’équipe.",
          },
          {
            title: "Tester avant de déployer",
            text: "Vérifier les flux, les accès et les intégrations sur un périmètre de recette adapté.",
          },
        ].map((s) => (
          <article key={s.title}>
            <span>✳</span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}

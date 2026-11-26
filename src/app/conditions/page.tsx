import { Head } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Conditions de d\u00e9monstration" };
export default function Page() {
  return (
    <>
      <Head
        tag="INFORMATIONS"
        title="Conditions de démonstration"
        text="Vitrine du projet Osiris · 26 novembre 2026"
      />
      <section className="container editorial section compact">
        <p>
          Les profils, chiffres, prix d’articles et documents du site sont
          fictifs. La simulation ne génère aucune facture fiscale et ne réalise
          aucun encaissement. La feuille de route propose des priorités de
          conception et non un engagement de livraison. Les intégrations de
          paiement, fonctionnalités fiscales, comptables et sociales nécessitent
          une validation spécifique avant mise en production.
        </p>
        <Link href="/contact" className="text-link">
          Nous contacter
        </Link>
      </section>
    </>
  );
}

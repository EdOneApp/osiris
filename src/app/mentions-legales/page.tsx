import { Head } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Mentions l\u00e9gales" };
export default function Page() {
  return (
    <>
      <Head
        tag="INFORMATIONS"
        title="Mentions légales"
        text="Vitrine du projet Osiris · 26 novembre 2026"
      />
      <section className="container editorial section compact">
        <p>
          Éditeur et contact : Daniel Guedegbe, danielguedegbe10027@gmail.com,
          +225 07 48 73 33 65. Hébergement : GitHub Pages, GitHub, Inc. Osiris
          est ici présenté comme un projet ERP. Cette vitrine ne commercialise
          aucun abonnement et ne traite aucun paiement.
        </p>
        <Link href="/contact" className="text-link">
          Nous contacter
        </Link>
      </section>
    </>
  );
}

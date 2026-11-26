import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import Image from "next/image";
export const metadata = { title: "Le projet" };
export default function Page() {
  return (
    <>
      <Head
        tag="OSIRIS, UNE VISION ANCRÉE ICI"
        title="Rendre la gestion plus lisible."
        text="Un projet ERP pour les PME ivoiriennes, construit autour de trois domaines : les stocks, les ventes et la comptabilité commerciale."
      />
      <section className="container about-image">
        <Image
          src="/images/commerce-ivoirien.webp"
          alt="Scène fictive de commerce ivoirien, illustration générée par IA"
          width={1500}
          height={1000}
        />
        <p className="fine">
          Illustration générée par IA. Les personnes représentées ne sont pas
          des clients.
        </p>
      </section>
      <section className="container editorial section">
        <h2>Relier ce qui est dispersé.</h2>
        <p>
          La vision Osiris part d’un constat simple : une entreprise a besoin de
          comprendre ses articles, ses ventes et ses flux sans perdre le
          contexte entre les outils.
        </p>
        <h3>Une base technique métier.</h3>
        <p>
          Le projet présenté dans le portfolio repose sur Django et PostgreSQL.
          Cette vitrine Next.js montre son univers et ses parcours sans
          connecter de backend de gestion.
        </p>
        <h3>Les priorités ne sont pas des fonctionnalités livrées.</h3>
        <p>
          Le document de travail propose un périmètre de base et des extensions.
          Les connecteurs de paiement, la FNE, le paramétrage comptable, la paie
          et le mode hors ligne doivent être validés et développés avant tout
          usage réel.
        </p>
        <Link className="text-link" href="/feuille-de-route">
          Explorer les priorités
        </Link>
      </section>
      <CTA />
    </>
  );
}

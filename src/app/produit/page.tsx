import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import Dashboard from "@/components/Dashboard";
import Phone from "@/components/Phone";
export const metadata = { title: "Les interfaces" };
export default function Page() {
  return (
    <>
      <Head
        tag="UNE EXPÉRIENCE, TOUS VOS ÉCRANS"
        title="Du bureau au creux de la main."
        text="Une interface de pilotage, une caisse tactile et une vue mobile. Explorez la vision produit avec un jeu de données fictif et cohérent."
      />
      <section className="container section compact">
        <Dashboard />
      </section>
      <section className="container section product-mobile">
        <div>
          <p className="eyebrow">LE MOBILE, SANS SECOND RÔLE</p>
          <h2>
            Les chiffres utiles.
            <br />
            Au bon format.
          </h2>
          <p className="lead">
            Même logique, même hiérarchie. Une maquette mobile qui met
            l’essentiel à portée de main.
          </p>
          <Link className="button" href="/demo">
            Essayer la caisse
          </Link>
        </div>
        <Phone />
      </section>
      <CTA />
    </>
  );
}

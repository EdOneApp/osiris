import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import { modules } from "@/data/content";
export const metadata = { title: "Les modules" };
export default function Page() {
  return (
    <>
      <Head
        tag="LE PÉRIMÈTRE PRODUIT"
        title="Tout se relie. Tout devient plus clair."
        text="Huit domaines pour explorer la vision Osiris, de la gestion du stock au pilotage. Les fonctionnalités listées constituent un périmètre proposé, à confirmer."
      />
      <section className="container section compact module-grid">
        {modules.map((m) => (
          <Link href={"/modules/" + m.slug} key={m.slug}>
            <span className="module-symbol">{m.symbol}</span>
            <h3>{m.name}</h3>
            <p>{m.text}</p>
            <span className="module-link">Découvrir les priorités</span>
          </Link>
        ))}
      </section>
      <CTA />
    </>
  );
}

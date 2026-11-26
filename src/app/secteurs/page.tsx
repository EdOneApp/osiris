import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import { sectors } from "@/data/content";
export const metadata = { title: "Votre m\u00e9tier" };
export default function Page() {
  return (
    <>
      <Head
        tag="LE TERRAIN COMME POINT DE DÉPART"
        title="Votre métier a ses propres repères."
        text="Boutique, grossiste, alimentation ou commerce spécialisé : adaptons le périmètre aux opérations qui comptent pour vous."
      />
      <section className="container section compact sector-grid">
        {sectors.map((s) => (
          <Link href={"/secteurs/" + s.slug} key={s.slug}>
            <span>{s.symbol}</span>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </Link>
        ))}
      </section>
      <CTA />
    </>
  );
}

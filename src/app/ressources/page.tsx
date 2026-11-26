import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import { guides } from "@/data/content";
export const metadata = { title: "Ressources" };
export default function Page() {
  return (
    <>
      <Head
        tag="LE CARNET OSIRIS"
        title="Mieux comprendre. Mieux organiser."
        text="Des repères pour réfléchir à vos stocks, au crédit client et à la préparation d’un outil métier."
      />
      <section className="container section compact guide-grid">
        {guides.map((g, i) => (
          <Link href={"/ressources/" + g.slug} key={g.slug}>
            <div className={"guide-art guide-" + i}>{["▧", "▤", "✳"][i]}</div>
            <p className="eyebrow">{g.tag}</p>
            <h3>{g.title}</h3>
          </Link>
        ))}
      </section>
      <CTA />
    </>
  );
}

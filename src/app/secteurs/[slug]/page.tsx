import { sectors } from "@/data/content";
import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import Phone from "@/components/Phone";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return sectors.map((m) => ({ slug: m.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: sectors.find((m) => m.slug === slug)?.name };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = sectors.find((m) => m.slug === slug);
  if (!s) notFound();
  return (
    <>
      <Head tag={s.name} title={s.title} text={s.text} />
      <section className="container section compact sector-detail">
        <div>
          <span className="module-symbol big-symbol">{s.symbol}</span>
          <h2>Partir de vos usages.</h2>
          <ul className="checklist">
            {s.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>
            Pistes d’adaptation à confirmer lors du cadrage. Aucun connecteur
            métier ni outil réglementé n’est actif sur cette vitrine.
          </p>
          <Link className="button" href="/contact">
            Décrire mon activité
          </Link>
        </div>
        <Phone />
      </section>
      <CTA />
    </>
  );
}

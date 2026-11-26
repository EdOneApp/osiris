import { guides } from "@/data/content";
import { Head, CTA } from "@/components/ui";
import Link from "next/link";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return guides.map((m) => ({ slug: m.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: guides.find((m) => m.slug === slug)?.title };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = guides.find((m) => m.slug === slug);
  if (!g) notFound();
  return (
    <>
      <Head
        tag={g.tag}
        title={g.title}
        text="Le carnet Osiris · Repères pour préparer votre projet"
      />
      <article className="container editorial section compact">
        <p className="lead">{g.text}</p>
        <p>{g.next}</p>
        <Link href="/ressources" className="text-link">
          Toutes les ressources
        </Link>
      </article>
      <CTA />
    </>
  );
}

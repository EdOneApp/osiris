import { modules, sectors, guides } from "@/data/content";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    ...[
      "",
      "produit",
      "demo",
      "modules",
      "secteurs",
      "feuille-de-route",
      "tarifs",
      "accompagnement",
      "a-propos",
      "ressources",
      "aide",
      "contact",
      "credits",
      "mentions-legales",
      "confidentialite",
      "conditions",
    ],
    ...modules.map((m) => "modules/" + m.slug),
    ...sectors.map((m) => "secteurs/" + m.slug),
    ...guides.map((g) => "ressources/" + g.slug),
  ].map((p) => ({
    url: "https://osiris.myoctogone.com/" + p + (p ? "/" : ""),
    lastModified: "2026-11-26",
  }));
}

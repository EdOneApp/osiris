import { Head, CTA } from "@/components/ui";
import ModuleExplorer from "@/components/ModuleExplorer";
export const metadata = { title: "P\u00e9rim\u00e8tre & priorit\u00e9s" };
export default function Page() {
  return (
    <>
      <Head
        tag="LES PRIORITÉS, EN TOUTE CLARTÉ"
        title="Une vision structurée. Pas une liste de promesses."
        text="Le brief distingue un socle proposé, des évolutions envisagées et des extensions à étudier. Filtrez les fonctionnalités pour parcourir le périmètre."
      />
      <section className="container section compact">
        <ModuleExplorer />
      </section>
      <CTA />
    </>
  );
}

import { Head } from "@/components/ui";
import Link from "next/link";
import Contact from "@/components/Contact";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <>
      <Head
        tag="PARLONS DE VOTRE QUOTIDIEN"
        title="Le bon point de départ, c’est un échange."
        text="Votre activité, vos équipes, vos priorités. Présentez votre besoin pour réfléchir à un périmètre adapté."
      />
      <section className="container section compact contact-grid">
        <div>
          <h2>Daniel Guedegbe</h2>
          <p>
            Conception de systèmes métier,
            <br />
            applications web et mobile.
          </p>
          <a href="mailto:danielguedegbe10027@gmail.com">
            danielguedegbe10027@gmail.com
          </a>
          <a href="tel:+2250748733365">+225 07 48 73 33 65</a>
          <Link href="https://guedegbe.com" className="text-link">
            Voir le portfolio
          </Link>
        </div>
        <Contact />
      </section>
    </>
  );
}

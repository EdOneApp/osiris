import { Head } from "@/components/ui";
import Link from "next/link";
export const metadata = { title: "Confidentialit\u00e9" };
export default function Page() {
  return (
    <>
      <Head
        tag="INFORMATIONS"
        title="Confidentialité"
        text="Vitrine du projet Osiris · 26 novembre 2026"
      />
      <section className="container editorial section compact">
        <p>
          Aucun compte, cookie publicitaire ou outil de mesure d’audience n’est
          intégré. La démonstration conserve ses choix uniquement en mémoire et
          ne stocke pas de données métier. Le formulaire prépare un message sur
          votre appareil puis ouvre WhatsApp, où vous choisissez de l’envoyer.
          WhatsApp est un service tiers. L’hébergeur reçoit les données
          techniques nécessaires à la consultation. Contact :
          danielguedegbe10027@gmail.com.
        </p>
        <Link href="/contact" className="text-link">
          Nous contacter
        </Link>
      </section>
    </>
  );
}

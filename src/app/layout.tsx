import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Chrome from "@/components/Chrome";
import { Footer } from "@/components/ui";
const font = localFont({
  src: [
    { path: "../../public/fonts/NeueMontreal-Regular.otf", weight: "400" },
    { path: "../../public/fonts/NeueMontreal-Bold.otf", weight: "700" },
  ],
  variable: "--font-main",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://osiris.myoctogone.com"),
  title: {
    default: "Osiris — Votre entreprise. Enfin en clair.",
    template: "%s · Osiris",
  },
  description:
    "Découvrez Osiris, le projet ERP pour les PME ivoiriennes : stocks, ventes et comptabilité commerciale. Interfaces web et mobile, démonstration et vision produit.",
  openGraph: {
    title: "Osiris — Votre entreprise. Enfin en clair.",
    images: ["/images/og-osiris.webp"],
    locale: "fr_FR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={font.variable}>
        <a className="skip" href="#main">
          Aller au contenu
        </a>
        <Chrome />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

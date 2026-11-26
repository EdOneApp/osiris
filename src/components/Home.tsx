import Link from "next/link";
import Image from "next/image";
import Dashboard from "./Dashboard";
import Phone from "./Phone";
import Motion from "./Motion";
import Icon from "./Icon";
import { CTA } from "./ui";
import { modules, sectors, guides } from "@/data/content";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy container">
          <p className="eyebrow">
            <span /> ERP POUR PME IVOIRIENNES
          </p>
          <h1>
            Votre entreprise.
            <br />
            Enfin <em>en clair.</em>
          </h1>
          <p className="lead">
            Les stocks, les ventes, les chiffres. Une même vision pour retrouver
            le fil de votre activité, du comptoir au bureau.
          </p>
          <div className="actions">
            <Link href="/demo" className="button">
              Prendre Osiris en main
            </Link>
            <Link href="/modules" className="text-link">
              Découvrir les modules
            </Link>
          </div>
          <div className="hero-detail">
            <span>STOCKS</span>
            <i />
            <span>VENTES</span>
            <i />
            <span>PILOTAGE</span>
            <span className="hero-detail-note">
              Une vision pensée pour le terrain.
            </span>
          </div>
        </div>
        <div className="hero-product container">
          <div className="product-browser">
            <div className="browser-bar">
              <span />
              <span />
              <span />
              <p>osiris / espace entreprise</p>
              <b>APERÇU INTERACTIF</b>
            </div>
            <Dashboard compact />
          </div>
          <div className="hero-float">
            <span>✳</span>
            <div>
              Tout se relie.
              <br />
              <b>Vous y voyez clair.</b>
            </div>
          </div>
          <span className="orbit-label">
            Le quotidien,
            <br />
            bien orchestré.
          </span>
        </div>
      </section>
      <section className="promise-strip">
        <div className="container">
          <p>CONÇU AUTOUR DE VOTRE QUOTIDIEN</p>
          <span>Du stock au comptoir</span>
          <span>Du grand écran au mobile</span>
          <span>D’Abidjan à vos équipes</span>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">FINI LES INFORMATIONS ÉPARPILLÉES</p>
            <h2>
              Trois piliers.
              <br />
              Une vue d’ensemble.
            </h2>
          </div>
          <p>
            Le catalogue d’un côté, la caisse de l’autre, les chiffres dans un
            cahier. Osiris imagine un point de rencontre pour vos opérations.
          </p>
        </div>
        <div className="pillar-grid">
          {[modules[0], modules[1], modules[5]].map((m, i) => (
            <Link key={m.slug} href={"/modules/" + m.slug}>
              <div className={"pillar-art pillar-" + i}>
                <Icon kind={["box", "receipt", "chart"][i]} />
                <span>
                  {
                    [
                      "Le bon article.",
                      "La bonne vente.",
                      "La bonne perspective.",
                    ][i]
                  }
                </span>
              </div>
              <p className="eyebrow">{m.name}</p>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="flow-section">
        <div className="container flow-grid">
          <div>
            <p className="eyebrow">CHAQUE OPÉRATION A UNE SUITE</p>
            <h2>
              Une vente.
              <br />
              Tout un <em>mouvement.</em>
            </h2>
            <p className="lead">
              Un produit rejoint le panier, le montant se précise, l’activité
              devient lisible. Découvrez le fil conducteur de la vision Osiris.
            </p>
            <Link href="/demo" className="text-link">
              Essayer la caisse de démonstration
            </Link>
            <p className="fine">
              Animation illustrative. Aucun stock ni paiement réel n’est
              connecté.
            </p>
          </div>
          <Motion />
        </div>
      </section>
      <section className="container section mobile-story">
        <div className="phone-scene">
          <span className="phone-halo" />
          <Phone />
          <div className="phone-sticky">
            <Icon kind="chart" />
            <span>
              Le cap,
              <br />
              <b>même en mouvement.</b>
            </span>
          </div>
        </div>
        <div>
          <p className="eyebrow">LE BUREAU TIENT DANS LA MAIN</p>
          <h2>
            Gardez le fil.
            <br />
            Où que vous soyez.
          </h2>
          <p className="lead">
            Des informations hiérarchisées, des montants lisibles et une
            interface pensée pour le grand écran comme pour le téléphone.
          </p>
          <div className="benefit">
            <Icon kind="box" />
            <div>
              <b>Un coup d’œil sur les stocks</b>
              <p>
                Repérer les références à surveiller et retrouver les produits.
              </p>
            </div>
          </div>
          <div className="benefit">
            <Icon kind="receipt" />
            <div>
              <b>Le détail derrière le montant</b>
              <p>
                Distinguer les ventes, les encaissements et ce qui reste dû.
              </p>
            </div>
          </div>
          <Link href="/produit" className="button">
            Explorer les interfaces
          </Link>
        </div>
      </section>
      <section className="merchant-section">
        <div className="container merchant-grid">
          <div className="merchant-photo">
            <Image
              src="/images/commerce-ivoirien.webp"
              alt="Scène illustrative créée par IA : commerçante et gestion d’une boutique en Côte d’Ivoire"
              width={1500}
              height={1000}
            />
            <span>LE COMMERCE, AU QUOTIDIEN</span>
          </div>
          <div>
            <p className="eyebrow">PENSÉ POUR NOS RÉALITÉS</p>
            <h2>
              Les bons outils.
              <br />
              Les bons repères.
            </h2>
            <p className="lead">
              Du commerce de quartier à la PME qui grandit : les unités, les
              ventes à crédit, les boutiques et les équipes méritent un outil à
              leur mesure.
            </p>
            <p>
              Le projet s’appuie sur Django et PostgreSQL. Sa feuille de route
              explore les intégrations locales et les besoins métier, à valider
              avant leur mise en service.
            </p>
            <Link href="/a-propos" className="text-link">
              Notre approche
            </Link>
            <p className="fine">
              Illustration générée par IA, sans témoignage client.
            </p>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">UN PÉRIMÈTRE QUI PREND DE LA PROFONDEUR</p>
            <h2>
              Tout part
              <br />
              de votre métier.
            </h2>
          </div>
          <Link href="/modules" className="text-link">
            Explorer les huit modules
          </Link>
        </div>
        <div className="module-grid">
          {modules.map((m) => (
            <Link href={"/modules/" + m.slug} key={m.slug}>
              <span className="module-symbol">{m.symbol}</span>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
              <span className="module-link">Découvrir le périmètre</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="sectors-section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">VOTRE QUOTIDIEN A SES PARTICULARITÉS</p>
              <h2>
                Pas une entreprise
                <br />
                ne ressemble à l’autre.
              </h2>
            </div>
            <p>
              Des parcours à adapter à votre organisation.
              <br />
              Le bon périmètre se définit ensemble.
            </p>
          </div>
          <div className="sector-grid">
            {sectors.map((s) => (
              <Link href={"/secteurs/" + s.slug} key={s.slug}>
                <span>{s.symbol}</span>
                <h3>{s.name}</h3>
                <p>{s.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">UNE VISION HONNÊTE DU PRODUIT</p>
            <h2>
              Commencer utile.
              <br />
              Grandir avec méthode.
            </h2>
          </div>
          <p>
            Un socle proposé, des évolutions envisagées et des extensions à
            étudier. Les priorités ne sont pas des promesses de livraison.
          </p>
        </div>
        <div className="phases">
          <div>
            <span className="phase-label">LE SOCLE PROPOSÉ</span>
            <h3>Maîtriser le quotidien.</h3>
            <p>
              Catalogue, mouvements, ventes, caisse et lecture de l’activité.
            </p>
          </div>
          <div>
            <span className="phase-label">LES ÉVOLUTIONS ENVISAGÉES</span>
            <h3>Relier les opérations.</h3>
            <p>
              Multi-boutiques, documents, intégrations et processus de
              validation.
            </p>
          </div>
          <div>
            <span className="phase-label">LES EXTENSIONS À ÉTUDIER</span>
            <h3>Aller plus loin.</h3>
            <p>Prévisions, IA, API, mini-boutique et spécialisations métier.</p>
          </div>
        </div>
        <Link
          href="/feuille-de-route"
          className="button secondary roadmap-button"
        >
          Voir le périmètre détaillé
        </Link>
      </section>
      <section className="container section resource-home">
        <div className="section-head">
          <div>
            <p className="eyebrow">LE CARNET OSIRIS</p>
            <h2>
              De bons repères
              <br />
              pour mieux avancer.
            </h2>
          </div>
          <Link href="/ressources" className="text-link">
            Toutes les ressources
          </Link>
        </div>
        <div className="guide-grid">
          {guides.map((g, i) => (
            <Link href={"/ressources/" + g.slug} key={g.slug}>
              <div className={"guide-art guide-" + i}>
                <Icon kind={["box", "receipt", "grid"][i]} />
              </div>
              <p className="eyebrow">{g.tag}</p>
              <h3>{g.title}</h3>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}

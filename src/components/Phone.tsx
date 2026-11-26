import { sales, money } from "@/data/content";
import { balances } from "@/lib/erp";
import Icon from "./Icon";
export default function Phone() {
  const b = balances(sales);
  return (
    <div className="phone">
      <div className="phone-status">
        <b>9:41</b>
        <span className="island" />
        <span>▰ ▮</span>
      </div>
      <div className="phone-content">
        <div className="phone-brand">
          ✳ osiris.<span>DK</span>
        </div>
        <p className="phone-label">BONJOUR DANIEL</p>
        <h3>
          Votre entreprise.
          <br />À portée de main.
        </h3>
        <div className="phone-amount">
          <small>VENTES ILLUSTRÉES</small>
          <b>{money(b.sales)}</b>
          <span>3 ventes · données fictives</span>
          <div className="phone-mini-bars">
            {[24, 38, 29, 45, 36, 54, 42, 60, 52, 70, 62, 84].map((h, i) => (
              <i key={i} style={{ height: h }} />
            ))}
          </div>
        </div>
        <div className="phone-info">
          <div>
            <small>Encaissé</small>
            <b>{money(b.paid)}</b>
          </div>
          <div>
            <small>Reste dû</small>
            <b>{money(b.due)}</b>
          </div>
        </div>
        <div className="phone-section-title">
          <b>Dernières ventes</b>
          <span>Démo</span>
        </div>
        {sales.slice(0, 2).map((s) => (
          <div className="phone-sale" key={s.id}>
            <span>
              <Icon kind="receipt" />
            </span>
            <div>
              <b>{s.client}</b>
              <small>
                {s.id} · {s.time}
              </small>
            </div>
            <strong>{money(s.total)}</strong>
          </div>
        ))}
        <div className="phone-alert">
          <Icon kind="box" />
          <div>
            <b>2 produits à surveiller</b>
            <small>Seuils et stocks fictifs</small>
          </div>
        </div>
        <div className="phone-bottom">
          <span>
            <Icon kind="grid" />
            Accueil
          </span>
          <span>
            <Icon kind="box" />
            Stocks
          </span>
          <span>
            <Icon kind="receipt" />
            Ventes
          </span>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { products, money } from "@/data/content";
import { cartTotal, normalize } from "@/lib/erp";
export default function POS() {
  const [cart, setCart] = useState<Record<string, number>>({}),
    [query, setQuery] = useState(""),
    [done, setDone] = useState(false);
  const total = cartTotal(products, cart);
  function add(id: string) {
    const p = products.find((p) => p.id === id)!;
    if ((cart[id] || 0) < p.stock) {
      setCart({ ...cart, [id]: (cart[id] || 0) + 1 });
      setDone(false);
    }
  }
  function remove(id: string) {
    const next = { ...cart };
    if (next[id] > 1) next[id]--;
    else delete next[id];
    setCart(next);
    setDone(false);
  }
  return (
    <div className="pos">
      <div className="pos-catalog">
        <div className="pos-header">
          <div>
            <p className="eyebrow">CAISSE · SIMULATION LOCALE</p>
            <h3>La vente, simplement.</h3>
          </div>
          <span className="demo-pill">AUCUN ENCAISSEMENT</span>
        </div>
        <label className="pos-search">
          Chercher un produit
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Riz, savon, cahier…"
          />
        </label>
        <div className="pos-products">
          {products
            .filter((p) => normalize(p.name).includes(normalize(query)))
            .map((p) => (
              <button
                key={p.id}
                disabled={(cart[p.id] || 0) >= p.stock}
                onClick={() => add(p.id)}
              >
                <span className="pos-product-icon">{p.symbol}</span>
                <b>{p.name}</b>
                <span>{money(p.price)}</span>
                <small>
                  {p.stock === 0
                    ? "Rupture · démo"
                    : p.stock + " disponibles · démo"}
                </small>
              </button>
            ))}
        </div>
      </div>
      <div className="pos-cart">
        <div className="cart-heading">
          <h3>Votre panier</h3>
          <span>EXEMPLE</span>
        </div>
        {!Object.keys(cart).length ? (
          <p className="cart-empty">
            Ajoutez un article pour simuler une vente. Les quantités restent
            limitées au stock fictif.
          </p>
        ) : (
          <div className="cart-lines">
            {Object.entries(cart).map(([id, q]) => {
              const p = products.find((p) => p.id === id)!;
              return (
                <div key={id}>
                  <div>
                    <b>{p.name}</b>
                    <small>{money(p.price)} / unité</small>
                  </div>
                  <div className="quantity">
                    <button
                      aria-label={"Retirer une unité de " + p.name}
                      onClick={() => remove(id)}
                    >
                      −
                    </button>
                    <span>{q}</span>
                    <button
                      aria-label={"Ajouter une unité de " + p.name}
                      disabled={q >= p.stock}
                      onClick={() => add(id)}
                    >
                      +
                    </button>
                  </div>
                  <strong>{money(q * p.price)}</strong>
                </div>
              );
            })}
          </div>
        )}
        <div className="cart-total">
          <span>Total illustratif</span>
          <b>{money(total)}</b>
        </div>
        <button
          className="button"
          disabled={!total}
          onClick={() => setDone(true)}
        >
          Préparer le récapitulatif
        </button>
        {done && (
          <p className="pos-success" role="status">
            Récapitulatif prêt : {money(total)}. Aucun paiement ni facture émis.
          </p>
        )}
        <p className="fine">
          Montants de démonstration, sans traitement fiscal. Le stock réel n’est
          pas modifié.
        </p>
      </div>
    </div>
  );
}

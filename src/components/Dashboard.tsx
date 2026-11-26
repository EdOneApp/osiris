"use client";
import { useState } from "react";
import { products, sales, money } from "@/data/content";
import { balances, normalize, stockState } from "@/lib/erp";
import Icon from "./Icon";
export default function Dashboard({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState("Vue d’ensemble"),
    [query, setQuery] = useState("");
  const b = balances(sales);
  const tabs = ["Vue d’ensemble", "Stocks", "Ventes", "Trésorerie"];
  const found = products.filter((p) =>
    normalize(p.name + " " + p.id).includes(normalize(query)),
  );
  return (
    <div className={"dashboard " + (compact ? "compact-dashboard" : "")}>
      <aside className="dash-sidebar">
        <b className="dash-brand">✳ osiris.</b>
        <span className="dash-workspace">
          LAGUNE COMMERCE <small>Entreprise fictive</small>
        </span>
        <small className="dash-label">ESPACE DE TRAVAIL</small>
        {tabs.map((t, i) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            <Icon kind={["grid", "box", "receipt", "chart"][i]} />
            {t}
          </button>
        ))}
        <div className="dash-user">
          <span>DK</span>
          <div>
            Daniel K.<small>Profil de démonstration</small>
          </div>
        </div>
      </aside>
      <div className="dash-main">
        <div className="dash-top">
          <span>
            Mon entreprise <span className="crumb">/ {tab}</span>
          </span>
          <span className="demo-pill">DÉMONSTRATION</span>
        </div>
        <div className="dash-greeting">
          <div>
            <p>VOTRE ACTIVITÉ, EN CLAIR</p>
            <h3>
              {tab === "Vue d’ensemble"
                ? "Bonjour Daniel, gardons le cap."
                : tab === "Stocks"
                  ? "Votre stock, sans angle mort."
                  : tab === "Ventes"
                    ? "Chaque vente a son histoire."
                    : "Ce qui entre. Ce qui reste."}
            </h3>
          </div>
          <span className="date-chip">26 NOV. · EXEMPLE</span>
        </div>
        <div className="kpis">
          <div>
            <span>
              <Icon kind="chart" />
              Ventes illustrées
            </span>
            <b>{money(b.sales)}</b>
            <small>3 ventes dans le jeu de démo</small>
          </div>
          <div>
            <span>
              <Icon kind="receipt" />
              Encaissements illustrés
            </span>
            <b>{money(b.paid)}</b>
            <small>Règlements partiels inclus</small>
          </div>
          <div>
            <span>
              <Icon kind="box" />
              Reste à encaisser
            </span>
            <b>{money(b.due)}</b>
            <small>Montant fictif, pas de relance</small>
          </div>
        </div>
        {tab === "Stocks" ? (
          <div className="inventory">
            <label className="dash-search">
              <Icon kind="search" />
              <input
                placeholder="Rechercher un produit…"
                aria-label="Rechercher un produit"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Produit</th>
                    <th>Référence</th>
                    <th>Stock</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {found.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <span className="product-symbol">{p.symbol}</span>
                        <b>{p.name}</b>
                      </td>
                      <td>{p.id}</td>
                      <td>{p.stock}</td>
                      <td>
                        <span
                          className={
                            "status " + (p.stock < p.min ? "warning" : "")
                          }
                        >
                          {stockState(p.stock, p.min)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!found.length && (
              <p className="empty">Aucun produit dans cet exemple.</p>
            )}
          </div>
        ) : tab === "Ventes" ? (
          <div className="dash-card">
            <div className="card-heading">
              <h4>Journal des ventes</h4>
              <span>3 documents fictifs</span>
            </div>
            <SalesTable />
          </div>
        ) : tab === "Trésorerie" ? (
          <div className="cash-grid">
            <div className="dash-card">
              <h4>Encaissements par vente</h4>
              {sales.map((s) => (
                <div className="balance-row" key={s.id}>
                  <div>
                    <b>{s.id}</b>
                    <small>{s.client}</small>
                  </div>
                  <strong>{money(s.paid)}</strong>
                </div>
              ))}
            </div>
            <div className="cash-summary">
              <Icon kind="receipt" />
              <p>Reste à encaisser</p>
              <h3>{money(b.due)}</h3>
              <span>V-1041 · Boutique Akwaba</span>
              <p>
                Une seule vente de démonstration avec un règlement partiel.
                Aucun compte bancaire connecté.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="dash-mid">
              <div className="dash-card">
                <div className="card-heading">
                  <h4>Répartition des ventes</h4>
                  <span>Jeu de démo</span>
                </div>
                <div
                  className="bar-chart"
                  role="img"
                  aria-label="Ventes fictives : 54 000, 65 000 et 34 000 FCFA"
                >
                  {sales.map((s, i) => (
                    <div className="bar-col" key={s.id}>
                      <b>{(s.total / 1000).toFixed(0)} k</b>
                      <div
                        style={{
                          height: (s.total / 65000) * 110,
                          background: i === 1 ? "#ee7b44" : "#28634b",
                        }}
                      />
                      <small>{s.time}</small>
                    </div>
                  ))}
                </div>
              </div>
              <div className="dash-card stock-alert">
                <div className="card-heading">
                  <h4>À garder à l’œil</h4>
                  <span className="alert-count">2</span>
                </div>
                {products
                  .filter((p) => p.stock < p.min)
                  .map((p) => (
                    <div className="alert-line" key={p.id}>
                      <span className="product-symbol">{p.symbol}</span>
                      <div>
                        <b>{p.name}</b>
                        <small>
                          {p.stock} en stock · seuil {p.min}
                        </small>
                      </div>
                      <span className="warning-dot" />
                    </div>
                  ))}
                <p>Exemples d’alertes de réapprovisionnement</p>
              </div>
            </div>
            <div className="dash-card">
              <div className="card-heading">
                <h4>Dernières ventes</h4>
                <span>AUJOURD’HUI · DÉMO</span>
              </div>
              <SalesTable />
            </div>
          </>
        )}
        <p className="dash-disclaimer">
          Données fictives · interface locale · aucun compte ni paiement
          connecté
        </p>
      </div>
    </div>
  );
}
function SalesTable() {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Document / Client</th>
            <th>Total</th>
            <th>Règlement</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td>
                <b>{s.id}</b>
                <small>{s.client}</small>
              </td>
              <td>{money(s.total)}</td>
              <td>{money(s.paid)}</td>
              <td>
                <span
                  className={"status " + (s.paid < s.total ? "warning" : "")}
                >
                  {s.paid === s.total ? "Réglé" : "Partiel"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

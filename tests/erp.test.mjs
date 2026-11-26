import test from "node:test";
import assert from "node:assert/strict";
import { cartTotal, balances, stockState, normalize } from "../src/lib/erp.ts";
const p = [{ id: "RIZ", price: 18000, cost: 15000, stock: 2 }];
test("panier : total et contraintes de stock", () => {
  assert.equal(cartTotal(p, { RIZ: 2 }), 36000);
  assert.equal(cartTotal(p, {}), 0);
  for (const q of [-1, 3, 0.5]) assert.throws(() => cartTotal(p, { RIZ: q }));
  assert.throws(() => cartTotal(p, { INCONNU: 1 }));
});
test("règlement partiel et reste dû", () => {
  assert.deepEqual(
    balances([
      { total: 54000, paid: 54000 },
      { total: 65000, paid: 40000 },
      { total: 34000, paid: 34000 },
    ]),
    { sales: 153000, paid: 128000, due: 25000 },
  );
  assert.throws(() => balances([{ total: 20, paid: 30 }]));
});
test("seuils de stock et recherche normalisée", () => {
  assert.equal(stockState(0, 10), "Rupture");
  assert.equal(stockState(8, 10), "À réapprovisionner");
  assert.equal(stockState(10, 10), "Disponible");
  assert.equal(normalize("ÉPICERIE"), "epicerie");
});

export type Item = { id: string; price: number; stock: number; cost: number };
export function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
export function cartTotal(items: Item[], cart: Record<string, number>) {
  return Object.entries(cart).reduce((sum, [id, q]) => {
    const p = items.find((p) => p.id === id);
    if (!p || !Number.isInteger(q) || q < 0 || q > p.stock)
      throw new Error("Quantité invalide");
    return sum + p.price * q;
  }, 0);
}
export function balances(rows: { total: number; paid: number }[]) {
  return rows.reduce(
    (r, s) => {
      if (s.total < 0 || s.paid < 0 || s.paid > s.total)
        throw new Error("Montant invalide");
      return {
        sales: r.sales + s.total,
        paid: r.paid + s.paid,
        due: r.due + s.total - s.paid,
      };
    },
    { sales: 0, paid: 0, due: 0 },
  );
}
export function stockState(stock: number, min: number) {
  return stock === 0
    ? "Rupture"
    : stock < min
      ? "À réapprovisionner"
      : "Disponible";
}

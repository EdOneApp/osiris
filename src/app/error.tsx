"use client";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="container page-head section">
      <h1>Un imprévu technique.</h1>
      <p>Rechargeons cette vue pour reprendre le fil.</p>
      <button className="button" onClick={reset}>
        Réessayer
      </button>
    </section>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { modules, stages } from "@/data/content";
export default function ModuleExplorer() {
  const [stage, setStage] = useState("all");
  return (
    <>
      <div className="filter-bar" aria-label="Filtrer le périmètre">
        {[["all", "Tout le périmètre"], ...Object.entries(stages)].map(
          ([k, v]) => (
            <button
              key={k}
              aria-pressed={stage === k}
              onClick={() => setStage(k)}
            >
              {v}
            </button>
          ),
        )}
      </div>
      <p className="scope-note">
        Ces repères indiquent une priorité de conception, pas un statut de
        livraison. Les intégrations et obligations applicables restent à
        valider.
      </p>
      <div className="roadmap-grid">
        {modules
          .filter((m) =>
            m.features.some((f) => stage === "all" || f.stage === stage),
          )
          .map((m) => (
            <article key={m.slug}>
              <Link href={"/modules/" + m.slug}>
                <span className="module-symbol">{m.symbol}</span>
                <h3>{m.name}</h3>
              </Link>
              <ul>
                {m.features
                  .filter((f) => stage === "all" || f.stage === stage)
                  .map((f) => (
                    <li key={f.label}>
                      <span>{f.label}</span>
                      <small className={"stage " + f.stage}>
                        {stages[f.stage as keyof typeof stages]}
                      </small>
                    </li>
                  ))}
              </ul>
            </article>
          ))}
      </div>
    </>
  );
}

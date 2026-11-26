"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Motion() {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlay(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return (
    <div className="motion-frame">
      <Image
        src={
          play
            ? "/animations/flux-vente.gif"
            : "/animations/flux-vente-still.png"
        }
        alt="Animation du parcours illustratif : produit, vente et tableau de bord Osiris"
        width={960}
        height={600}
        unoptimized
      />
      <button aria-pressed={play} onClick={() => setPlay(!play)}>
        {play ? "Mettre l’animation en pause" : "Lire l’animation"}
      </button>
    </div>
  );
}

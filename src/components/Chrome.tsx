"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
const links = [
  ["Le produit", "/produit"],
  ["Les modules", "/modules"],
  ["Votre métier", "/secteurs"],
  ["Ressources", "/ressources"],
];
export default function Chrome() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="header">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-icon">✳</span>osiris
        <span className="brand-dot">.</span>
      </Link>
      <nav className="desktop-nav" aria-label="Navigation principale">
        {links.map(([l, h]) => (
          <Link
            key={h}
            href={h}
            aria-current={path.startsWith(h) ? "page" : undefined}
          >
            {l}
          </Link>
        ))}
      </nav>
      <Link href="/demo" className="button nav-cta">
        Explorer la démo
      </Link>
      <button
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Fermer" : "Menu"}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Navigation mobile"
        >
          {[
            ...links,
            ["Explorer la démo", "/demo"],
            ["Contact", "/contact"],
          ].map(([l, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)}>
              {l}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

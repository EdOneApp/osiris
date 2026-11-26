"use client";
import { useState } from "react";
export default function Contact() {
  const [name, setName] = useState(""),
    [company, setCompany] = useState(""),
    [need, setNeed] = useState("Stocks et ventes"),
    [message, setMessage] = useState("");
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(
          "https://wa.me/2250748733365?text=" +
            encodeURIComponent(
              "Bonjour Daniel, je suis " +
                name +
                ", entreprise : " +
                company +
                ". Besoin : " +
                need +
                ". " +
                message,
            ),
          "_blank",
          "noopener,noreferrer",
        );
      }}
    >
      <div className="form-row">
        <label>
          Votre nom
          <input
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Votre entreprise
          <input
            autoComplete="organization"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>
      <label>
        Votre priorité
        <select value={need} onChange={(e) => setNeed(e.target.value)}>
          <option>Stocks et ventes</option>
          <option>Caisse et encaissement</option>
          <option>Pilotage et comptabilité commerciale</option>
          <option>Un système sur mesure</option>
        </select>
      </label>
      <label>
        Parlez-nous de votre activité
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </label>
      <button className="button">Préparer mon message WhatsApp</button>
      <p className="fine">
        Le formulaire ne transmet rien à un serveur Osiris. Le message s’ouvre
        dans WhatsApp ; vous choisissez ensuite de l’envoyer.
      </p>
    </form>
  );
}

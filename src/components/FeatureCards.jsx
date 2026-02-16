import React from "react";
import { FEATURES } from "../data/content.js";

export default function FeatureCards() {
  return (
    <section className="grid3">
      {FEATURES.map((f) => (
        <article key={f.title} className="card">
          <div className="icon">{f.icon}</div>
          <h3 className="cardTitle">{f.title}</h3>
          <p className="cardText">{f.text}</p>
        </article>
      ))}
    </section>
  );
}

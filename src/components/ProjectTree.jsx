import React from "react";
import { PROJECT_TREE } from "../data/content.js";

export default function ProjectTree() {
  return (
    <section className="cardWide">
      <div className="cardWideHeader">
        <span className="chip">📁</span>
        <h3 className="cardWideTitle">Estructura del proyecto</h3>
      </div>

      <pre className="codeBlock">
        <code>{PROJECT_TREE}</code>
      </pre>
    </section>
  );
}

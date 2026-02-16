import React from "react";

export default function Hero() {
  return (
    <section className="heroCard">
      <div>
        <h2 className="heroTitle">Organización de carpetas y archivos</h2>
        <p className="heroSubtitle">
        </p>

        <div className="heroActions">
          <a className="btnPrimary" href="https://vitejs.dev" target="_blank" rel="noreferrer">
            Ver Vite
          </a>
          <a className="btnSecondary" href="https://react.dev" target="_blank" rel="noreferrer">
            Ver React
          </a>
        </div>
      </div>
    </section>
  );
}

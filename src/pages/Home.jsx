import React from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import FeatureCards from "../components/FeatureCards.jsx";
import ProjectTree from "../components/ProjectTree.jsx";

export default function Home() {
  return (
    <div className="bg">
      <div className="glow" />

      <Navbar />

      <main className="container">
        <Hero />
        <FeatureCards />
        <ProjectTree />
        <footer className="footer">
          <p>
            Hecho con <b>React + Vite</b> — Evidencia de organización de carpetas y archivos.
          </p>
        </footer>
      </main>
    </div>
  );
}

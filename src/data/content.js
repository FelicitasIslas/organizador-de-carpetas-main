export const FEATURES = [
  {
    icon: "📁",
    title: "Estructura del framework",
    text: "La organización corresponde a React + Vite (src, assets, components, pages, main.jsx, App.jsx).",
  },
  {
    icon: "✅",
    title: "Archivos organizados",
    text: "Separación por responsabilidad: pages (vistas), components (reutilizables), assets (estilos).",
  },
  {
    icon: "🚀",
    title: "Funcional",
    text: "El proyecto corre con npm run dev y es desplegable en Netlify (build en dist).",
  },
];

export const PROJECT_TREE = `organizador-de-carpetas/
├─ src/
│  ├─ assets/
│  │  └─ index.css
│  ├─ components/
│  │  ├─ Navbar.jsx
│  │  ├─ Hero.jsx
│  │  ├─ FeatureCards.jsx
│  │  └─ ProjectTree.jsx
│  ├─ data/
│  │  └─ content.js
│  ├─ pages/
│  │  └─ Home.jsx
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
├─ package.json
└─ README.md`;

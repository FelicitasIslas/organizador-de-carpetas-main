import React from "react";

const TREE = [
  {
    name: "src/",
    children: [
      { name: "assets/", children: [{ name: "index.css" }] },
      { name: "components/", children: [{ name: "Navbar.jsx" }, { name: "FolderTree.jsx" }] },
      { name: "pages/", children: [{ name: "Home.jsx" }] },
      { name: "App.jsx" },
      { name: "main.jsx" },
    ],
  },
  { name: "index.html" },
  { name: "package.json" },
  { name: "README.md" },
];

function Node({ item, level = 0 }) {
  const hasChildren = item.children && item.children.length > 0;
  return (
    <div style={{ marginLeft: level * 16, lineHeight: 1.8, fontFamily: "monospace" }}>
      {hasChildren ? "📁 " : "📄 "}
      {item.name}
      {hasChildren && item.children.map((c, i) => <Node key={i} item={c} level={level + 1} />)}
    </div>
  );
}

export default function FolderTree() {
  return (
    <section style={{ padding: 16, border: "1px solid #e5e7eb", borderRadius: 12, background: "white" }}>
      <h2 style={{ marginTop: 0 }}>Estructura del proyecto</h2>
      <div style={{ padding: 12, background: "#f9fafb", borderRadius: 10 }}>
        {TREE.map((item, idx) => (
          <Node key={idx} item={item} />
        ))}
      </div>
    </section>
  );
}

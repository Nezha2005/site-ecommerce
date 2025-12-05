import React from "react";
import Produit from "./Produit";

function Produits() {
  const produits = [
    {
      id: 1,
      nom: "Ordinateur Portable",
      prix: 899,
      description: "Ordinateur portable haute performance",
      image: "💻",
    },
    {
      id: 2,
      nom: "Smartphone",
      prix: 599,
      description: "Smartphone dernier cri avec écran OLED",
      image: "📱",
    },
    {
      id: 3,
      nom: "Écouteurs Bluetooth",
      prix: 129,
      description: "Écouteurs sans fil avec réduction de bruit",
      image: "🎧",
    },
    {
      id: 4,
      nom: "Montre Connectée",
      prix: 249,
      description: "Montre intelligente avec suivi de santé",
      image: "⌚",
    },
    {
      id: 5,
      nom: "Tablette",
      prix: 449,
      description: "Tablette 10 pouces avec stylet",
      image: "📱",
    },
    {
      id: 6,
      nom: "Enceinte Bluetooth",
      prix: 79,
      description: "Enceinte portable haute qualité sonore",
      image: "🔊",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "30px" }}>
        Nos Produits
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {produits.map((produit) => (
          <Produit key={produit.id} {...produit} />
        ))}
      </div>
    </div>
  );
}

export default Produits;

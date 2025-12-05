import React from "react";
import { useCart } from "./src/context/CartContext";

function Produit({ id, nom, prix, description, image }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ id, nom, prix, description, image });
    alert(`${nom} ajouté au panier !`);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        margin: "15px",
        padding: "20px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        maxWidth: "300px",
        textAlign: "center",
      }}
    >
      {image && (
        <div
          style={{
            width: "100%",
            height: "200px",
            backgroundColor: "#f0f0f0",
            borderRadius: "4px",
            marginBottom: "15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "48px",
          }}
        >
          {image}
        </div>
      )}
      <h3 style={{ margin: "10px 0", color: "#333" }}>{nom}</h3>
      {description && (
        <p style={{ color: "#666", fontSize: "14px", margin: "10px 0" }}>
          {description}
        </p>
      )}
      <p style={{ fontSize: "20px", fontWeight: "bold", color: "#2c3e50", margin: "15px 0" }}>
        {prix} €
      </p>
      <button
        onClick={handleAddToCart}
        style={{
          backgroundColor: "#3498db",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
          width: "100%",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#2980b9")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#3498db")}
      >
        Ajouter au Panier
      </button>
    </div>
  );
}

export default Produit;

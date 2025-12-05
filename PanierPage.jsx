import React from "react";
import { useCart } from "./src/context/CartContext";

function PanierPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2 style={{ color: "#2c3e50" }}>Mon Panier</h2>
        <p style={{ fontSize: "18px", color: "#7f8c8d", marginTop: "20px" }}>
          Votre panier est actuellement vide.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ color: "#2c3e50" }}>Mon Panier</h2>
        <button
          onClick={clearCart}
          style={{
            backgroundColor: "#e74c3c",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Vider le panier
        </button>
      </div>

      <div style={{ marginBottom: "30px" }}>
        {cartItems.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "20px",
              marginBottom: "15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0 0 10px 0", color: "#2c3e50" }}>
                {item.nom}
              </h3>
              <p style={{ margin: "5px 0", color: "#7f8c8d" }}>
                Prix unitaire: {item.prix} €
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={{
                    width: "30px",
                    height: "30px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    cursor: "pointer",
                    backgroundColor: "#ecf0f1",
                  }}
                >
                  -
                </button>
                <span style={{ minWidth: "30px", textAlign: "center" }}>
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={{
                    width: "30px",
                    height: "30px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    cursor: "pointer",
                    backgroundColor: "#ecf0f1",
                  }}
                >
                  +
                </button>
              </div>
              <div style={{ minWidth: "100px", textAlign: "right" }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: "bold",
                    color: "#2c3e50",
                  }}
                >
                  {(item.prix * item.quantity).toFixed(2)} €
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  backgroundColor: "#e74c3c",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: "2px solid #2c3e50",
          paddingTop: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3 style={{ color: "#2c3e50" }}>Total:</h3>
        <h3 style={{ color: "#27ae60", fontSize: "24px" }}>
          {getTotalPrice().toFixed(2)} €
        </h3>
      </div>

      <button
        style={{
          width: "100%",
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#27ae60",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
        onClick={() => alert("Commande passée avec succès !")}
      >
        Passer la commande
      </button>
    </div>
  );
}

export default PanierPage;

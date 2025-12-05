import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./src/context/CartContext";

function Header() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <header
      style={{
        backgroundColor: "#2c3e50",
        color: "white",
        padding: "20px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "white",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "28px" }}>🛒 Mon Site E-commerce</h1>
        </Link>
        <nav
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "4px",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#34495e";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "transparent";
            }}
          >
            Home
          </Link>
          <Link
            to="/produits"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "4px",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#34495e";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "transparent";
            }}
          >
            Produits
          </Link>
          <Link
            to="/panier"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "4px",
              position: "relative",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#34495e";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "transparent";
            }}
          >
            Panier
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-5px",
                  right: "5px",
                  backgroundColor: "#e74c3c",
                  color: "white",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {totalItems}
              </span>
            )}
          </Link>
          <Link
            to="/login"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "4px",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#34495e";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "transparent";
            }}
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;

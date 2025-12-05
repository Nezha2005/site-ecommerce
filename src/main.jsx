import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "../Header";
import Footer from "../Footer";
import Home from "../Home";
import Produits from "../Produits";
import PanierPage from "../PanierPage";
import Login from "../Login";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <main style={{ minHeight: "80vh", padding: "20px", backgroundColor: "#f8f9fa" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produits" element={<Produits />} />
            <Route path="/panier" element={<PanierPage />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


// App.jsx
import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Bonjour, ${name} !`);
  };

  return (
    <div style={{ padding: "50px", fontFamily: "Arial" }}>
      <h2>Formulaire simple React</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Nom :{" "}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Entrez votre nom"
          />
        </label>
        <button type="submit" style={{ marginLeft: "10px" }}>
          Envoyer
        </button>
      </form>
    </div>
  );
}

export default App;

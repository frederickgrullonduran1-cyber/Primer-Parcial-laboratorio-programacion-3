import { useState } from "react";
import { ListaNotas } from "./ListaNotas";

export const NotasApp = () => {
  const [nuevaNota, setNuevaNota] = useState("");
  const [notas, setNotas] = useState<string[]>([]);
  const [error, setError] = useState(""); 

  const agregarNota = () => {
    if (nuevaNota.trim() === "") {
      setError("No se puede agregar una nota vacía");
      return;
    }

    setNotas((prev) => [...prev, nuevaNota]);
    setNuevaNota("");
    setError(""); 
  };

  const borrarNota = (index: number) => {
    setNotas((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <img
        src="https://iconlogovector.com/uploads/images/2024/04/lg-661dcd60dabf7-TypeScript.webp"
        alt="Logo TypeScript"
        className="logo"
      />

      <h1>Notas Personales</h1>

      <div className="input-group">
        <textarea
          placeholder="Nueva Nota"
          value={nuevaNota}
          onChange={(e) => {
            setNuevaNota(e.target.value);
            setError(""); 
          }}
          rows={2}
          style={{ resize: "none" }}
        />

        <button onClick={agregarNota}>Agregar Nota</button>
      </div>

      {/* MENSAJE DE ERROR */}
      {error && (
        <p style={{ color: "#c0765f", textAlign: "center", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      <ListaNotas notas={notas} borrarNota={borrarNota} />
    </div>
  );
};

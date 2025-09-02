import { useState } from "react";
import CardLibro from "./tarjeta";

const BuscadorLibros = ({ libros, cargando, error, traerLibros, agregaLibroALaLista })=> {
  const [query, setQuery] = useState("");

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Escribe el libro que estas buscando..."
      />
      <button onClick={() => traerLibros(query)}>Buscar</button>

      {cargando && <p>Cargando...</p>}
      {error && <p>{error}</p>}

      <div>
        {libros.map((libro) => (
          <CardLibro libro={libro} agregaLibroALaLista={agregaLibroALaLista} />
        ))}
      </div>
    </div>
  );
}

export default BuscadorLibros;

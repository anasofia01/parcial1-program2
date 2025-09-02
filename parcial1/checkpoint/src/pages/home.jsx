import { useState } from "react";
import BuscadorLibros from "../components/buscadorLibros";
import ListaLibros  from "../components/listaLibros";
import { dataLibros } from "../services/data";

const Home = () => {
  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [listaLectura, setListaLectura] = useState([]);

  const traerLibros = async (query) => {
    setCargando(true);
    setError("");
    try {
      const results = await dataLibros(query);
      if (results.length === 0) setError("No se encontraron resultados");
      setLibros(results);
    } catch {
      setError("Algo salió mal al buscar los libros");
    } finally {
      setCargando(false);
    }
  };

  const agregaLibroALaLista = (libro) => {
    setListaLectura([...listaLectura, { ...libro, estado: "", notes: "" }]);
  };

const actualizarLibro = () => {
}

const eliminarLibro = () => {
};

  return (
    <div>
      <h1>Mi App de Libros</h1>

      <BuscadorLibros
        libros={libros}
        cargando={cargando}
        error={error}
        traerLibros={traerLibros}
        agregaLibroALaLista={agregaLibroALaLista}
      />

      <ListaLibros
        listaLectura={listaLectura}
        actualizarLibro={actualizarLibro}
        eliminarLibro={eliminarLibro}
      />
    </div>
  );
}

export default Home;

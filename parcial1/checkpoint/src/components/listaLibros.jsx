const ListaLibros = ({ listaLectura, actualizarLibro, eliminarLibro }) => {
  if (listaLectura.length === 0) return <p>Tu lista de lectura está vacía</p>;

  return (
    <div>
      <h2>Mi Lista de Lectura</h2>
      {listaLectura.map((libro) => (
        <div>
          <h4>{libro.title}</h4>
          <p>Autor: {libro.author_name}</p>
          <p>Año: {libro.first_publish_year || "N/A"}</p>

          <label>
            Estado:
            <select
              value={libro.estado}
              onChange={(e) => actualizarLibro( { ...libro, estado: e.target.value })}
            >
              <option>Pendiente</option>
              <option>Leyendo</option>
              <option>Terminado</option>
            </select>
          </label>
          <label>
            Notas:
            <input
              type="text"
              value={libro.notes}
              onChange={(e) => actualizarLibro( { ...libro, notes: e.target.value })}
            />
          </label>
          <button onClick={() => eliminarLibro()}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}

export default ListaLibros;

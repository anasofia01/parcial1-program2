const CardLibro = ({ libro, agregaLibroALaLista }) => {
  return (
    <div>
      <h4>{libro.title}</h4>
      <p>Autor: {libro.author_name}</p>
      <p>Año: {libro.first_publish_year  || "N/A"}</p>
      <button onClick={() => agregaLibroALaLista(libro)}>Agregar a Lista</button>
    </div>
  );
}

export default CardLibro;

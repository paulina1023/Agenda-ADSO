export default function ContactoCard({ nombre, apellido, telefono, correo, etiqueta, onEditar, onEliminar }) {
  const tag = (etiqueta || "").toLowerCase();
  let tagClass = "tag-default";
  if (tag.includes("aprendiz")) tagClass = "tag-aprendiz";
  else if (tag.includes("instructor")) tagClass = "tag-instructor";
  else if (tag.includes("acudiente")) tagClass = "tag-acudiente";
  else if (tag.includes("amig")) tagClass = "tag-amig";

  return (
    <article className="card-contacto">
      <div className="card-left">
        <div className="card-header">
          <h3 className="card-nombre">{nombre} {apellido}</h3>
        </div>
        <div className="card-body">
          <p className="card-telefono">{telefono} 📱</p>
          {correo ? <p className="card-correo">{correo} ✉️</p> : null}
        </div>
      </div>

      <div className="card-actions">
        {etiqueta && (
          <p className={`card-etiqueta ${tagClass}`}>{etiqueta}</p>
        )}
        <button type="button" className="edit-btn" onClick={onEditar}>
          Editar
        </button>
        <button type="button" className="delete-btn" onClick={onEliminar}>
          Eliminar
        </button>
      </div>
    </article>
  );
}
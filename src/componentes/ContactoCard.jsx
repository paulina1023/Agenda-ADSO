export default function ContactoCard({ nombre, apellido, telefono, correo, etiqueta, onEditar, onEliminar }) {
  const tag = (etiqueta || "").toLowerCase();
  let tagClass = "bg-gray-100 text-gray-700";
  if (tag.includes("aprendiz")) tagClass = "bg-yellow-100 text-yellow-700";
  else if (tag.includes("instructor")) tagClass = "bg-pink-100 text-pink-700";
  else if (tag.includes("acudiente")) tagClass = "bg-indigo-100 text-indigo-700";
  else if (tag.includes("amig")) tagClass = "bg-green-100 text-green-700";

  return (
    <article className="card-contacto flex justify-between items-start gap-4 p-4 rounded-xl bg-white shadow border">
      <div className="card-left flex flex-col gap-2">
        <div className="card-header">
          <h3 className="card-nombre text-lg font-semibold">{nombre} {apellido}</h3>
        </div>
        <div className="card-body flex items-center gap-3">
          <p className="card-telefono inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-semibold">{telefono} 📱</p>
          {correo ? <p className="card-correo inline-flex items-center px-3 py-1 rounded-full bg-pink-50 text-pink-600 font-semibold">{correo} ✉️</p> : null}
        </div>
      </div>

      <div className="card-actions flex items-center gap-2">
        {etiqueta && (
          <p className={`card-etiqueta px-3 py-1 rounded-full font-semibold ${tagClass}`}>{etiqueta}</p>
        )}
        <button type="button" className="edit-btn px-3 py-1 rounded-md text-pink-600 font-medium" onClick={onEditar}>
          Editar
        </button>
        <button type="button" className="delete-btn px-3 py-1 rounded-md text-gray-600 font-medium" onClick={onEliminar}>
          Eliminar
        </button>
      </div>
    </article>
  );
}
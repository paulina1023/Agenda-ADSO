export default function ContactoCard({ nombre, apellido, telefono, correo, etiqueta, onEditar, onEliminar }) {
  const tag = (etiqueta || "").toLowerCase();
  let tagClass = "bg-slate-100 text-slate-600";
  if (tag.includes("aprendiz")) tagClass = "bg-rose-100 text-rose-700";
  else if (tag.includes("instructor")) tagClass = "bg-rose-50 text-rose-700";
  else if (tag.includes("acudiente")) tagClass = "bg-rose-50 text-rose-700";
  else if (tag.includes("amig")) tagClass = "bg-rose-50 text-rose-700";

  return (
    <article className="rounded-[2rem] border border-rose-100 bg-white p-5 shadow-sm shadow-rose-100/20 transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="truncate text-lg font-semibold text-slate-900">{nombre} {apellido}</h3>
            {etiqueta && (
              <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${tagClass}`}>
                {etiqueta}
              </span>
            )}
          </div>
          <div className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            <p className="flex items-center gap-2">📱 {telefono}</p>
            {correo ? <p className="flex items-center gap-2">✉️ {correo}</p> : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-900 transition duration-200 ease-out hover:bg-rose-200"
            onClick={onEditar}
          >
            Editar
          </button>
          <button
            type="button"
            className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition duration-200 ease-out hover:bg-rose-100"
            onClick={onEliminar}
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
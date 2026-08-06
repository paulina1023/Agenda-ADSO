export default function ContactoCard({ nombre, apellido, telefono, correo, etiqueta, onEditar, onEliminar }) {
  const tag = (etiqueta || "").toLowerCase();
  let tagClass = "bg-slate-100 text-slate-600";
  if (tag.includes("aprendiz")) tagClass = "bg-rose-100 text-rose-700";
  else if (tag.includes("instructor")) tagClass = "bg-rose-50 text-rose-700";
  else if (tag.includes("acudiente")) tagClass = "bg-rose-50 text-rose-700";
  else if (tag.includes("amig")) tagClass = "bg-rose-50 text-rose-700";

  return (
    <article className="rounded-[2rem] border border-rose-100 bg-white p-5 shadow-sm shadow-rose-100/20 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg animate-fade-in-up">
      <div className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="min-w-0 truncate text-xl font-semibold text-slate-900">{nombre} {apellido}</h3>
              {etiqueta && (
                <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${tagClass}`}>
                  {etiqueta}
                </span>
              )}
            </div>
            <div className="rounded-[1.5rem] bg-rose-100 px-4 py-3 text-sm font-medium text-rose-900">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex min-w-0 items-center gap-3 rounded-full bg-rose-50 px-3 py-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base">📱</span>
                  <span className="min-w-0 whitespace-nowrap text-[0.8rem] sm:text-sm">{telefono}</span>
                </div>
                <div className="flex min-w-0 items-center gap-3 rounded-full bg-rose-50 px-3 py-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base">✉️</span>
                  <span className="min-w-0 whitespace-nowrap text-[0.8rem] sm:text-sm">{correo || 'Sin correo'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3 sm:items-start">
            <button
              type="button"
              className="rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 transition duration-200 ease-out hover:bg-rose-50"
              onClick={onEditar}
            >
              Editar
            </button>
            <button
              type="button"
              className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-900 transition duration-200 ease-out hover:bg-rose-200"
              onClick={onEliminar}
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
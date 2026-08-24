export default function Formulario({
  formulario,
  editandoId,
  mensaje,
  onChange,
  onSubmit,
  onCancelar,
}) {
  // Verificamos si el mensaje viene como objeto { tipo: 'exito'|'error', texto: '...' } o como string simple
  const esExito = typeof mensaje === "object" ? mensaje?.tipo === "exito" : false;
  const textoMensaje = typeof mensaje === "object" ? mensaje?.texto : mensaje;

  return (
    <form
      className="grid gap-6 rounded-[2rem] border border-rose-100 bg-white/95 p-6 shadow-lg shadow-rose-100/30 animate-fade-in"
      onSubmit={onSubmit}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">
            {editandoId ? "Editar contacto" : "Agregar contacto"}
          </h2>
        </div>
        <span className="inline-flex items-center rounded-full bg-rose-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-rose-700 ring-1 ring-rose-100">
          {editandoId ? "Edición" : "Nuevo"}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid min-w-0 gap-2 text-sm text-slate-700">
          <span>Nombre</span>
          <input
            className="w-full rounded-3xl border border-rose-100 bg-rose-50 px-4 py-3 text-slate-900 outline-none transition duration-200 ease-out focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
            name="nombre"
            value={formulario.nombre}
            onChange={onChange}
            placeholder="Ej. Laura"
          />
        </label>

        <label className="grid min-w-0 gap-2 text-sm text-slate-700">
          <span>Apellido</span>
          <input
            className="w-full rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-slate-900 outline-none transition duration-300 ease-out focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100"
            name="apellido"
            value={formulario.apellido}
            onChange={onChange}
            placeholder="Ej. Gómez"
          />
        </label>

        <label className="grid min-w-0 gap-2 text-sm text-slate-700">
          <span>Correo</span>
          <input
            className="w-full rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-slate-900 outline-none transition duration-300 ease-out focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100"
            type="email"
            name="correo"
            value={formulario.correo}
            onChange={onChange}
            placeholder="Ej. laura@email.com"
            autoComplete="email"
          />
        </label>

        <label className="grid min-w-0 gap-2 text-sm text-slate-700">
          <span>Teléfono</span>
          <input
            className="w-full rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-slate-900 outline-none transition duration-300 ease-out focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100"
            name="telefono"
            value={formulario.telefono}
            onChange={onChange}
            placeholder="Ej. 300 000 0000"
          />
        </label>

        <label className="grid min-w-0 gap-2 text-sm text-slate-700">
          <span>Etiqueta</span>
          <select
            className="w-full rounded-3xl border border-rose-100 bg-rose-50 px-4 py-3 text-slate-900 outline-none transition duration-200 ease-out focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
            name="etiqueta"
            value={formulario.etiqueta}
            onChange={onChange}
          >
            <option value="Aprendiz">Aprendiz</option>
            <option value="Instructor">Instructor</option>
            <option value="Acudiente">Acudiente</option>
            <option value="Amig@">Amig@</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        {editandoId ? (
          <button
            type="button"
            className="rounded-full border border-rose-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition duration-300 ease-out hover:bg-rose-50"
            onClick={onCancelar}
          >
            Cancelar
          </button>
        ) : null}
        <button
          type="submit"
          className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-rose-200 px-5 py-3 text-sm font-semibold text-rose-900 transition duration-200 ease-out hover:bg-rose-300 whitespace-nowrap"
        >
          {editandoId ? "Actualizar contacto" : "Guardar contacto"}
        </button>
      </div>

      {textoMensaje ? (
        <p
          className={`rounded-[1.5rem] px-4 py-3 text-sm ring-1 ${
            esExito
              ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
              : "bg-rose-50 text-rose-700 ring-rose-200"
          }`}
        >
          {textoMensaje}
        </p>
      ) : null}
    </form>
  );
}
export default function Formulario({
  formulario,
  editandoId,
  mensaje,
  onChange,
  onSubmit,
  onCancelar,
}) {
  return (
    <form
      className="contact-form p-6 rounded-2xl bg-gradient-to-br from-white via-pink-50 to-white shadow-lg border border-pink-200"
      onSubmit={onSubmit}
    >
      <h2 className="text-lg font-semibold mb-3">{editandoId ? "Editar contacto" : "Agregar contacto"}</h2>

      <div className="form-grid grid gap-4">
        <label className="flex flex-col gap-2 text-sm text-gray-600">
          <span>Nombre</span>
          <input
            className="px-3 py-2 border rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-pink-200 outline-none"
            name="nombre"
            value={formulario.nombre}
            onChange={onChange}
            placeholder="Ej. Laura"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-600">
          <span>Apellido</span>
          <input
            className="px-3 py-2 border rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-pink-200 outline-none"
            name="apellido"
            value={formulario.apellido}
            onChange={onChange}
            placeholder="Ej. Gómez"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-600">
          <span>Correo</span>
          <input
            className="px-3 py-2 border rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-pink-200 outline-none"
            type="email"
            name="correo"
            value={formulario.correo}
            onChange={onChange}
            placeholder="Ej. laura@email.com"
            autoComplete="email"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-600">
          <span>Teléfono</span>
          <input
            className="px-3 py-2 border rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-pink-200 outline-none"
            name="telefono"
            value={formulario.telefono}
            onChange={onChange}
            placeholder="Ej. 300 000 0000"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-600">
          <span>Etiqueta</span>
          <select
            className="px-3 py-2 border rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-pink-200 outline-none"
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

      <div className="form-actions flex gap-3 mt-4">
        <button
          type="submit"
          className="bg-pink-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-pink-600"
        >
          {editandoId ? "Actualizar contacto" : "Guardar contacto"}
        </button>
        {editandoId ? (
          <button
            type="button"
            className="cancel-btn bg-gray-100 text-gray-700 px-3 py-2 rounded-lg"
            onClick={onCancelar}
          >
            Cancelar
          </button>
        ) : null}
      </div>

      {mensaje ? <p className="form-message text-pink-600 mt-3">{mensaje}</p> : null}
    </form>
  );
}

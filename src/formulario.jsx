export default function Formulario({
  formulario,
  editandoId,
  mensaje,
  onChange,
  onSubmit,
  onCancelar,
}) {
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h2>{editandoId ? "Editar contacto" : "Agregar contacto"}</h2>
      <div className="form-grid">
        <label>
          <span>Nombre</span>
          <input
            name="nombre"
            value={formulario.nombre}
            onChange={onChange}
            placeholder="Ej. Laura"
          />
        </label>
        <label>
          <span>Apellido</span>
          <input
            name="apellido"
            value={formulario.apellido}
            onChange={onChange}
            placeholder="Ej. Gómez"
          />
        </label>
        <label>
          <span>Correo</span>
          <input
            type="email"
            name="correo"
            value={formulario.correo}
            onChange={onChange}
            placeholder="Ej. laura@email.com"
            autoComplete="email"
          />
        </label>
        <label>
          <span>Teléfono</span>
          <input
            name="telefono"
            value={formulario.telefono}
            onChange={onChange}
            placeholder="Ej. 300 000 0000"
          />
        </label>
        <label>
          <span>Etiqueta</span>
          <select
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

      <div className="form-actions">
        <button type="submit">
          {editandoId ? "Actualizar contacto" : "Guardar contacto"}
        </button>
        {editandoId ? (
          <button type="button" className="cancel-btn" onClick={onCancelar}>
            Cancelar
          </button>
        ) : null}
      </div>

      {mensaje ? <p className="form-message">{mensaje}</p> : null}
    </form>
  );
}

import { useEffect, useState } from "react";
import Saludo from "./componentes/saludo";
import ContactoCard from "./componentes/ContactoCard";
import "./App.css";

const contactosIniciales = [
  {
    id: 1,
    nombre: "Paulina",
    apellido: "Garzón",
    telefono: "302 339 11 47",
    etiqueta: "Aprendiz",
  },
  {
    id: 2,
    nombre: "Cristian",
    apellido: "Acevedo",
    telefono: "311 543 6547",
    etiqueta: "Instructor",
  },
  {
    id: 3,
    nombre: "Natalia",
    apellido: "Montoya",
    telefono: "300 221 04 31",
    etiqueta: "Acudiente",
  },
];

const formularioVacio = {
  nombre: "",
  apellido: "",
  telefono: "",
  etiqueta: "Aprendiz",
};


function App() {
  const [contactos, setContactos] = useState(() => {
    if (typeof window === "undefined") return contactosIniciales;

    const guardados = window.localStorage.getItem("agenda-contactos");
    return guardados ? JSON.parse(guardados) : contactosIniciales;
  });
  const [formulario, setFormulario] = useState(formularioVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("agenda-contactos", JSON.stringify(contactos));
    }
  }, [contactos]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const resetFormulario = () => {
    setFormulario(formularioVacio);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formulario.nombre.trim() || !formulario.apellido.trim() || !formulario.telefono.trim()) {
      setMensaje("Completa los campos obligatorios");
      return;
    }

    const datosContacto = {
      nombre: formulario.nombre.trim(),
      apellido: formulario.apellido.trim(),
      telefono: formulario.telefono.trim(),
      etiqueta: formulario.etiqueta.trim() || "Aprendiz",
    };

    if (editandoId !== null) {
      setContactos((prev) =>
        prev.map((contacto) => (contacto.id === editandoId ? { ...contacto, ...datosContacto } : contacto))
      );
      setMensaje("Contacto actualizado");
    } else {
      const nuevoContacto = {
        id: Date.now(),
        ...datosContacto,
      };
      setContactos((prev) => [nuevoContacto, ...prev]);
      setMensaje("Contacto agregado");
    }

    setEditandoId(null);
    resetFormulario();
  };

  const handleEditar = (contacto) => {
    setEditandoId(contacto.id);
    setFormulario({
      nombre: contacto.nombre,
      apellido: contacto.apellido,
      telefono: contacto.telefono,
      etiqueta: contacto.etiqueta,
    });
    setMensaje("Editando contacto");
  };

  const handleEliminar = (id) => {
    setContactos((prev) => prev.filter((contacto) => contacto.id !== id));

    if (editandoId === id) {
      setEditandoId(null);
      resetFormulario();
    }

    setMensaje("Contacto eliminado");
  };

  const handleCancelar = () => {
    setEditandoId(null);
    resetFormulario();
    setMensaje("");
  };

  // contadores por etiqueta
  const countsByEtiqueta = contactos.reduce((acc, c) => {
    const etiqueta = (c.etiqueta || "Sin etiqueta").trim();
    acc[etiqueta] = (acc[etiqueta] || 0) + 1;
    return acc;
  }, {
    "Amig@": 0,
    Instructor: 0,
  });

  const preferredOrder = ["Amig@", "Instructor"];
  const orderedEtiquetas = [
    ...preferredOrder,
    ...Object.keys(countsByEtiqueta).filter((k) => !preferredOrder.includes(k) && k !== "Amig@" && k !== "Instructor"),
  ];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-left">
          <p className="eyebrow">Agenda ADSO</p>
          <div className="header-title">
            <h1>
              Contactos <span className="highlight">y usuarios</span>
            </h1>
            <p className="kicker"></p>
          </div>
        </div>
      </header>

      <Saludo />

      <div className="stats-row">
        <div className="stat-badge">
          <span className="stat-number">{contactos.length}</span>
          <span className="stat-label">contactos</span>
        </div>
        {orderedEtiquetas.map((etiqueta) => (
          <div className="stat-badge" key={etiqueta}>
            <span className="stat-number">{countsByEtiqueta[etiqueta]}</span>
            <span className="stat-label">{etiqueta}</span>
          </div>
        ))}
      </div>

      <div className="main-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>{editandoId ? "Editar contacto" : "Agregar contacto"}</h2>
          <div className="form-grid">
            <label>
              <span>Nombre</span>
              <input name="nombre" value={formulario.nombre} onChange={handleChange} placeholder="Ej. Laura" />
            </label>
            <label>
              <span>Apellido</span>
              <input name="apellido" value={formulario.apellido} onChange={handleChange} placeholder="Ej. Gómez" />
            </label>
            <label>
              <span>Teléfono</span>
              <input name="telefono" value={formulario.telefono} onChange={handleChange} placeholder="Ej. 300 000 0000" />
            </label>
            <label>
              <span>Etiqueta</span>
              <select name="etiqueta" value={formulario.etiqueta} onChange={handleChange}>
                <option value="Aprendiz">Aprendiz</option>
                <option value="Instructor">Instructor</option>
                <option value="Acudiente">Acudiente</option>
                <option value="Amig@">Amig@</option>
              </select>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit">{editandoId ? "Actualizar contacto" : "Guardar contacto"}</button>
            {editandoId ? (
              <button type="button" className="cancel-btn" onClick={handleCancelar}>
                Cancelar
              </button>
            ) : null}
          </div>

          {mensaje ? <p className="form-message">{mensaje}</p> : null}
        </form>

        <section className="contact-list">
          {contactos.map((contacto) => (
            <ContactoCard
              key={contacto.id}
              {...contacto}
              onEditar={() => handleEditar(contacto)}
              onEliminar={() => handleEliminar(contacto.id)}
            />
          ))}
        </section>
      </div>
    </div>
  );
}

export default App;
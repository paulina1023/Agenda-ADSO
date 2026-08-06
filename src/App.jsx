import { useEffect, useState } from "react";
import Saludo from "./componentes/saludo";
import ContactoCard from "./componentes/ContactoCard";
import Formulario from "./formulario";
// `App.css` removed — styles migrated to Tailwind (`src/index.css`).

const contactosIniciales = [
  {
    id: 1,
    nombre: "Paulina",
    apellido: "Garzón",
    telefono: "302 339 11 47",
    correo: "paulina@email.com",
    etiqueta: "Aprendiz",
  },
  {
    id: 2,
    nombre: "Cristian",
    apellido: "Acevedo",
    telefono: "311 543 6547",
    correo: "cristian@email.com",
    etiqueta: "Instructor",
  },
  {
    id: 3,
    nombre: "Natalia",
    apellido: "Montoya",
    telefono: "300 221 04 31",
    correo: "natalia@email.com",
    etiqueta: "Acudiente",
  },
];

const formularioVacio = {
  nombre: "",
  apellido: "",
  telefono: "",
  correo: "",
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

    const correoTrim = formulario.correo.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formulario.nombre.trim() || !formulario.apellido.trim() || !formulario.telefono.trim() || !correoTrim) {
      setMensaje("Completa los campos obligatorios");
      return;
    }

    if (!emailRegex.test(correoTrim)) {
      setMensaje("Ingresa un correo válido");
      return;
    }

    const datosContacto = {
      nombre: formulario.nombre.trim(),
      apellido: formulario.apellido.trim(),
      telefono: formulario.telefono.trim(),
      correo: correoTrim,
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
      correo: contacto.correo || "",
      etiqueta: contacto.etiqueta,
    });
    setMensaje("Editando contacto");
  };

  const handleEliminar = (id) => {
    const confirmarEliminacion = window.confirm("¿Desea eliminar este contacto?");

    if (!confirmarEliminacion) {
      return;
    }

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
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-25 py-8">
      <div className="app-shell container mx-auto max-w-5xl p-6">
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

      <div className="stats-row flex gap-4 justify-center mb-4">
        <div className="stat-badge bg-white px-4 py-3 rounded-xl shadow flex flex-col items-center border">
          <span className="stat-number text-xl font-bold text-pink-600">{contactos.length}</span>
          <span className="stat-label text-sm text-gray-500">contactos</span>
        </div>
        {orderedEtiquetas.map((etiqueta) => (
          <div className="stat-badge bg-white px-4 py-3 rounded-xl shadow flex flex-col items-center border" key={etiqueta}>
            <span className="stat-number text-xl font-bold text-pink-600">{countsByEtiqueta[etiqueta]}</span>
            <span className="stat-label text-sm text-gray-500">{etiqueta}</span>
          </div>
        ))}
      </div>

      <div className="main-grid grid md:grid-cols-2 gap-6 items-start">
        <Formulario
          formulario={formulario}
          editandoId={editandoId}
          mensaje={mensaje}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancelar={handleCancelar}
        />

        <section className="contact-list space-y-4">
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
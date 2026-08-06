import { useEffect, useState } from "react";
import Saludo from "./componentes/saludo";
import ContactoCard from "./componentes/ContactoCard";
import Formulario from "./formulario";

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
  }, {});

  const preferredOrder = ["Aprendiz", "Instructor", "Acudiente", "Amig@"]; 
  const orderedEtiquetas = [
    ...preferredOrder.filter((etiqueta) => countsByEtiqueta[etiqueta] > 0),
    ...Object.keys(countsByEtiqueta).filter((k) => !preferredOrder.includes(k)),
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
        <section className="grid gap-8 rounded-[2rem] bg-gradient-to-r from-rose-100 via-rose-50 to-rose-100 p-8 text-rose-900 shadow-2xl shadow-rose-100/30 sm:grid-cols-[1.3fr_minmax(280px,0.9fr)] animate-fade-in-up">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-rose-500/70 animate-fade-in delay-100">Agenda ADSO</p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl animate-fade-in delay-200">Contactos <span className="block text-rose-700/90">y usuarios</span></h1>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-white/90 p-5 ring-1 ring-white/40 backdrop-blur-sm transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg animate-soft-zoom">
                <p className="text-sm uppercase tracking-[0.24em] text-rose-600">Contactos</p>
                <p className="mt-3 text-3xl font-semibold text-rose-900">{contactos.length}</p>
              </div>
              <div className="rounded-[1.5rem] bg-white/90 p-5 ring-1 ring-white/40 backdrop-blur-sm transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg animate-soft-zoom">
                <p className="text-sm uppercase tracking-[0.24em] text-rose-600">Etiquetas activas</p>
                <p className="mt-3 text-3xl font-semibold text-rose-900">{orderedEtiquetas.length}</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white/90 p-6 shadow-lg shadow-rose-100/30 ring-1 ring-white/40 backdrop-blur-sm">
            <Saludo />
          </div>
        </section>

        <section className="mt-10 grid gap-6 xl:grid-cols-[420px_1fr]">
          <div className="space-y-6">
            <div className="sticky top-8 rounded-[2rem] bg-white p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200/80">
              <Formulario
                formulario={formulario}
                editandoId={editandoId}
                mensaje={mensaje}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onCancelar={handleCancelar}
              />
            </div>
          </div>

          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {orderedEtiquetas.map((etiqueta) => (
                <div
                  key={etiqueta}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40"
                >
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{etiqueta}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{countsByEtiqueta[etiqueta]}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 grid-cols-1">
              {contactos.map((contacto) => (
                <ContactoCard
                  key={contacto.id}
                  {...contacto}
                  onEditar={() => handleEditar(contacto)}
                  onEliminar={() => handleEliminar(contacto.id)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
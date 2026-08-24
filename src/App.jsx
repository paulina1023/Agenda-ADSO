import { useEffect, useState } from 'react';

export function App() {
  const [contacts, setContacts] = useState([]);
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [etiqueta, setEtiqueta] = useState('Aprendiz');
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const API_URL = 'http://localhost:5000/contactos';

  // 1. Obtener lista de contactos al cargar la página
  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Error al conectar con la API');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setContacts(data);
        else setContacts([]);
      })
      .catch((err) => {
        console.error('Error al cargar contactos:', err);
        setContacts([]);
      });
  }, []);

  // 2. Guardar un nuevo contacto (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: '', texto: '' });

    if (!nombre.trim() || !telefono.trim()) {
      setMensaje({ tipo: 'error', texto: 'Nombre y Teléfono son obligatorios' });
      return;
    }

    if (telefono.trim().length < 7) {
      setMensaje({ tipo: 'error', texto: 'El teléfono debe tener mínimo 7 caracteres' });
      return;
    }

    const newContact = {
      nombre,
      apellido,
      correo,
      telefono,
      etiqueta
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newContact),
      });

      const savedContact = await res.json();

      if (savedContact && (savedContact.id || savedContact.nombre)) {
        setContacts((prev) => [...prev, savedContact]);
        
        // Limpiar campos del formulario
        setNombre('');
        setApellido('');
        setCorreo('');
        setTelefono('');
        setEtiqueta('Aprendiz');

        setMensaje({ tipo: 'exito', texto: '¡Contacto guardado con éxito!' });
        setTimeout(() => setMensaje({ tipo: '', texto: '' }), 3000);
      } else {
        throw new Error('Respuesta inválida del servidor');
      }
    } catch (err) {
      console.error('Error al guardar contacto:', err);
      setMensaje({ tipo: 'error', texto: 'Ocurrió un error al guardar el contacto' });
    }
  };

  // Contadores dinámicos por etiqueta
  const countAmigos = contacts.filter(
    (c) => c.etiqueta === 'AMIG@' || c.etiqueta === 'Amigo'
  ).length;

  const countInstructores = contacts.filter(
    (c) => c.etiqueta === 'INSTRUCTOR' || c.etiqueta === 'Instructor'
  ).length;

  return (
    <div className="dashboard-container">
      {/* Banner Header */}
      <header className="banner-header">
        <div className="banner-left">
          <div>
            <span className="sub-title-small">AGENDA ADSO</span>
            <h1 className="main-title">
              Contactos <br />
              <span>y usuarios</span>
            </h1>
          </div>
          <div className="stat-card-white">
            <div className="sub-title-small">CONTACTOS</div>
            <div className="stat-num">{contacts.length}</div>
          </div>
        </div>

        <div className="banner-right">
          <div className="card-welcome">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="sub-title-small">BIENVENIDA</span>
              <span className="badge-adso">ADSO V4</span>
            </div>
            <h3 style={{ margin: '12px 0 0 0', fontSize: '1.2rem' }}>
              Bienvenido al <br /> curso de <span style={{ color: '#b30032' }}>React</span>
            </h3>
          </div>
        </div>
      </header>

      {/* Sección Principal Grid */}
      <div className="main-grid">
        {/* Columna Izquierda: Formulario Organizado */}
        <section className="card-container">
          <div className="card-header-inline">
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Agregar contacto</h2>
            <span className="badge-new">NUEVO</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  placeholder="Ej. Laura"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="pink-input"
                />
              </div>
              <div className="form-group">
                <label>Apellido</label>
                <input
                  type="text"
                  placeholder="Ej. Gómez"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  className="pink-input"
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Correo</label>
                <input
                  type="email"
                  placeholder="Ej. laura@email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="pink-input"
                />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="text"
                  placeholder="Ej. 300 000 000"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="pink-input"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label>Etiqueta</label>
              <select
                value={etiqueta}
                onChange={(e) => setEtiqueta(e.target.value)}
                className="pink-input"
              >
                <option value="Aprendiz">Aprendiz</option>
                <option value="AMIG@">AMIG@</option>
                <option value="INSTRUCTOR">INSTRUCTOR</option>
              </select>
            </div>

            <button type="submit" className="btn-pink-submit">
              Guardar contacto
            </button>
          </form>

          {/* Banner de alerta */}
          {mensaje.texto && (
            <div
              style={{
                marginTop: '12px',
                padding: '10px',
                borderRadius: '12px',
                textAlign: 'center',
                fontSize: '0.82rem',
                fontWeight: '600',
                backgroundColor: mensaje.tipo === 'exito' ? '#d1fae5' : '#ffe4e6',
                color: mensaje.tipo === 'exito' ? '#065f46' : '#9f1239',
                border: `1px solid ${mensaje.tipo === 'exito' ? '#a7f3d0' : '#fecdd3'}`
              }}
            >
              {mensaje.texto}
            </div>
          )}
        </section>

        {/* Columna Derecha: Tarjetas de Resumen y Contactos */}
        <section>
          <div className="stats-top-grid">
            <div className="stat-box">
              <div className="sub-title-small">AMIG@</div>
              <div className="stat-num" style={{ color: '#1e1e1e', marginTop: '6px' }}>
                {countAmigos}
              </div>
            </div>
            <div className="stat-box">
              <div className="sub-title-small">INSTRUCTOR</div>
              <div className="stat-num" style={{ color: '#1e1e1e', marginTop: '6px' }}>
                {countInstructores}
              </div>
            </div>
          </div>

          <div className="contacts-list">
            {contacts.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#888', fontSize: '0.9rem' }}>
                No hay contactos guardados todavía.
              </p>
            ) : (
              contacts.map((contact, index) => (
                <div key={contact.id || index} className="contact-card-item">
                  <div className="contact-info-left">
                    <div className="contact-name-row">
                      <span className="contact-name">
                        {contact.nombre} {contact.apellido}
                      </span>
                      <span className="tag-badge">{contact.etiqueta || 'APRENDIZ'}</span>
                    </div>
                    <div className="contact-details-row">
                      <span>📱 {contact.telefono}</span>
                      {contact.correo && <span>✉️ {contact.correo}</span>}
                    </div>
                  </div>

                  <div className="actions-right">
                    <button className="btn-pill-action">Editar</button>
                    <button className="btn-pill-action">Eliminar</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
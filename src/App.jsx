import { useEffect, useState } from 'react';

export function App() {
  const [contacts, setContacts] = useState([]);

  // Estados del formulario
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [etiqueta, setEtiqueta] = useState('Aprendiz');
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  // Estados para búsqueda y ordenamiento
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  // Estados para paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const [contactosPorPagina, setContactosPorPagina] = useState(3);

  const API_URL = 'http://localhost:5000/contactos';

  // =====================================================
  // 1. OBTENER CONTACTOS
  // =====================================================
  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al conectar con la API');
        }

        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setContacts(data);
        } else {
          setContacts([]);
        }
      })
      .catch((err) => {
        console.error('Error al cargar contactos:', err);
        setContacts([]);
      });
  }, []);

  // =====================================================
  // 2. GUARDAR NUEVO CONTACTO
  // =====================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMensaje({
      tipo: '',
      texto: '',
    });

    if (!nombre.trim() || !telefono.trim()) {
      setMensaje({
        tipo: 'error',
        texto: 'Nombre y Teléfono son obligatorios',
      });
      return;
    }

    if (telefono.trim().length < 7) {
      setMensaje({
        tipo: 'error',
        texto: 'El teléfono debe tener mínimo 7 caracteres',
      });
      return;
    }

    const newContact = {
      nombre,
      apellido,
      correo,
      telefono,
      etiqueta,
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newContact),
      });

      const savedContact = await res.json();

      if (savedContact && (savedContact.id || savedContact.nombre)) {
        setContacts((prev) => [...prev, savedContact]);

        // Limpiar formulario
        setNombre('');
        setApellido('');
        setCorreo('');
        setTelefono('');
        setEtiqueta('Aprendiz');

        // Volver a la primera página
        setPaginaActual(1);

        setMensaje({
          tipo: 'exito',
          texto: '¡Contacto guardado con éxito!',
        });

        setTimeout(() => {
          setMensaje({
            tipo: '',
            texto: '',
          });
        }, 3000);
      } else {
        throw new Error('Respuesta inválida del servidor');
      }
    } catch (err) {
      console.error('Error al guardar contacto:', err);

      setMensaje({
        tipo: 'error',
        texto: 'Ocurrió un error al guardar el contacto',
      });
    }
  };

  // =====================================================
  // 3. FILTRAR CONTACTOS
  // =====================================================
  const filteredContacts = contacts.filter((contacto) => {
    const nombreCompleto = `${contacto.nombre || ''} ${
      contacto.apellido || ''
    }`.toLowerCase();

    return nombreCompleto.includes(searchTerm.toLowerCase());
  });

  // =====================================================
  // 4. ORDENAR CONTACTOS
  // =====================================================
  const sortedContacts = [...filteredContacts].sort((a, b) => {
    const nameA = (a.nombre || '').toLowerCase();
    const nameB = (b.nombre || '').toLowerCase();

    if (sortOrder === 'asc') {
      return nameA.localeCompare(nameB);
    } else {
      return nameB.localeCompare(nameA);
    }
  });

  // =====================================================
  // 5. PAGINACIÓN
  // =====================================================
  const totalPaginas = Math.max(
    1,
    Math.ceil(sortedContacts.length / contactosPorPagina)
  );

  const indiceInicio =
    (paginaActual - 1) * contactosPorPagina;

  const indiceFin =
    indiceInicio + contactosPorPagina;

  const contactosPaginados = sortedContacts.slice(
    indiceInicio,
    indiceFin
  );

  // Reiniciar a página 1 cuando cambia la búsqueda,
  // el orden o la cantidad de contactos por página
  useEffect(() => {
    setPaginaActual(1);
  }, [searchTerm, sortOrder, contactosPorPagina]);

  // Evitar que la página quede fuera del rango
  useEffect(() => {
    if (paginaActual > totalPaginas) {
      setPaginaActual(totalPaginas);
    }
  }, [paginaActual, totalPaginas]);

  // =====================================================
  // RENDER
  // =====================================================
  return (
    <div className="dashboard-container">

      {/* =====================================================
          BANNER HEADER
      ===================================================== */}
      <header className="banner-header">

        <div className="banner-left">

          <div>
            <span className="sub-title-small">
              AGENDA ADSO
            </span>

            <h1 className="main-title">
              Contactos <br />
              <span>y usuarios</span>
            </h1>
          </div>

        </div>

        <div className="banner-right">

          <div className="card-welcome">

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span className="sub-title-small">
                BIENVENIDA
              </span>

              <span className="badge-adso">
                ADSO V4
              </span>
            </div>

            <h3
              style={{
                margin: '12px 0 0 0',
                fontSize: '1.2rem',
              }}
            >
              Bienvenido al <br />
              curso de{' '}

              <span style={{ color: '#b30032' }}>
                React
              </span>
            </h3>

          </div>

        </div>

      </header>

      {/* =====================================================
          SECCIÓN PRINCIPAL
      ===================================================== */}

      <div className="main-grid">

        {/* =====================================================
            COLUMNA IZQUIERDA - FORMULARIO
        ===================================================== */}

        <section className="card-container">

          <div className="card-header-inline">

            <h2
              style={{
                margin: 0,
                fontSize: '1.1rem',
              }}
            >
              Agregar contacto
            </h2>

            <span className="badge-new">
              NUEVO
            </span>

          </div>

          <form onSubmit={handleSubmit}>

            {/* Nombre y apellido */}

            <div className="form-grid-2">

              <div className="form-group">

                <label>
                  Nombre
                </label>

                <input
                  type="text"
                  placeholder="Ej. Laura"
                  value={nombre}
                  onChange={(e) =>
                    setNombre(e.target.value)
                  }
                  className="pink-input"
                />

              </div>

              <div className="form-group">

                <label>
                  Apellido
                </label>

                <input
                  type="text"
                  placeholder="Ej. Gómez"
                  value={apellido}
                  onChange={(e) =>
                    setApellido(e.target.value)
                  }
                  className="pink-input"
                />

              </div>

            </div>

            {/* Correo y teléfono */}

            <div className="form-grid-2">

              <div className="form-group">

                <label>
                  Correo
                </label>

                <input
                  type="email"
                  placeholder="Ej. laura@email.com"
                  value={correo}
                  onChange={(e) =>
                    setCorreo(e.target.value)
                  }
                  className="pink-input"
                />

              </div>

              <div className="form-group">

                <label>
                  Teléfono
                </label>

                <input
                  type="text"
                  placeholder="Ej. 300 000 000"
                  value={telefono}
                  onChange={(e) =>
                    setTelefono(e.target.value)
                  }
                  className="pink-input"
                />

              </div>

            </div>

            {/* Etiqueta */}

            <div
              className="form-group"
              style={{
                marginBottom: '16px',
              }}
            >

              <label>
                Etiqueta
              </label>

              <select
                value={etiqueta}
                onChange={(e) =>
                  setEtiqueta(e.target.value)
                }
                className="pink-input"
              >

                <option value="Aprendiz">
                  Aprendiz
                </option>

                <option value="AMIG@">
                  AMIG@
                </option>

                <option value="INSTRUCTOR">
                  INSTRUCTOR
                </option>

              </select>

            </div>

            <button
              type="submit"
              className="btn-pink-submit"
            >
              Guardar contacto
            </button>

          </form>

          {/* MENSAJE */}

          {mensaje.texto && (

            <div
              style={{
                marginTop: '12px',
                padding: '10px',
                borderRadius: '12px',
                textAlign: 'center',
                fontSize: '0.82rem',
                fontWeight: '600',

                backgroundColor:
                  mensaje.tipo === 'exito'
                    ? '#d1fae5'
                    : '#ffe4e6',

                color:
                  mensaje.tipo === 'exito'
                    ? '#065f46'
                    : '#9f1239',

                border: `1px solid ${
                  mensaje.tipo === 'exito'
                    ? '#a7f3d0'
                    : '#fecdd3'
                }`,
              }}
            >
              {mensaje.texto}
            </div>

          )}

        </section>


        {/* =====================================================
            COLUMNA DERECHA - CONTACTOS
        ===================================================== */}

        <section>

          {/* =====================================================
              BÚSQUEDA Y ORDENAMIENTO
          ===================================================== */}

          <div
            className="search-sort-bar"
            style={{
              display: 'flex',
              gap: '10px',
              marginBottom: '16px',
              flexWrap: 'wrap',
            }}
          >

            <input
              type="text"
              placeholder="🔍 Buscar por nombre o apellido..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="pink-input"
              style={{
                flex: 1,
              }}
            />

            <button
              type="button"
              onClick={() =>
                setSortOrder(
                  sortOrder === 'asc'
                    ? 'desc'
                    : 'asc'
                )
              }
              className="btn-pill-action"
              style={{
                padding: '0 16px',
                whiteSpace: 'nowrap',
              }}
            >
              Nombre:{' '}
              {sortOrder === 'asc'
                ? 'A-Z ↑'
                : 'Z-A ↓'}
            </button>

          </div>


          {/* =====================================================
              LISTA DE CONTACTOS
          ===================================================== */}

          <div className="contacts-list">

            {sortedContacts.length === 0 ? (

              <p
                style={{
                  textAlign: 'center',
                  color: '#888',
                  fontSize: '0.9rem',
                }}
              >
                {searchTerm
                  ? 'No se encontraron contactos que coincidan.'
                  : 'No hay contactos guardados todavía.'}
              </p>

            ) : (

              contactosPaginados.map(
                (contact, index) => (

                  <div
                    key={contact.id || index}
                    className="contact-card-item"
                  >

                    <div className="contact-info-left">

                      <div className="contact-name-row">

                        <span className="contact-name">

                          {contact.nombre}{' '}
                          {contact.apellido}

                        </span>

                        <span className="tag-badge">

                          {contact.etiqueta ||
                            'APRENDIZ'}

                        </span>

                      </div>

                      <div className="contact-details-row">

                        <span>
                          📱 {contact.telefono}
                        </span>

                        {contact.correo && (

                          <span>
                            ✉️ {contact.correo}
                          </span>

                        )}

                      </div>

                    </div>

                    <div className="actions-right">

                      <button
                        type="button"
                        className="btn-pill-action"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className="btn-pill-action"
                      >
                        Eliminar
                      </button>

                    </div>

                  </div>

                )
              )

            )}

          </div>


          {/* =====================================================
              INFORMACIÓN DE PÁGINA
          ===================================================== */}

          {sortedContacts.length > 0 && (

            <p
              style={{
                textAlign: 'center',
                color: '#777',
                fontSize: '0.85rem',
                marginTop: '14px',
                marginBottom: '8px',
              }}
            >
              Página {paginaActual} de {totalPaginas}
            </p>

          )}


          {/* =====================================================
              PAGINACIÓN
          ===================================================== */}

          {sortedContacts.length > 0 && (

            <div className="paginacion">

              {/* ANTERIOR */}

              <button
                type="button"
                disabled={paginaActual === 1}
                onClick={() =>
                  setPaginaActual((p) => p - 1)
                }
              >
                ← Anterior
              </button>


              {/* NÚMEROS */}

              {Array.from(
                {
                  length: totalPaginas,
                },
                (_, i) => i + 1
              ).map((numero) => (

                <button
                  type="button"
                  key={numero}
                  className={
                    numero === paginaActual
                      ? 'activo'
                      : ''
                  }
                  onClick={() =>
                    setPaginaActual(numero)
                  }
                >
                  {numero}
                </button>

              ))}


              {/* SIGUIENTE */}

              <button
                type="button"
                disabled={
                  paginaActual === totalPaginas
                }
                onClick={() =>
                  setPaginaActual((p) => p + 1)
                }
              >
                Siguiente →
              </button>

            </div>

          )}

        </section>

      </div>

    </div>
  );
}

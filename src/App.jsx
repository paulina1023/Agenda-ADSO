import { useEffect, useState } from 'react';

export function App() {
  const [contacts, setContacts] = useState([]);
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');

  const API_URL = 'http://localhost:5000/contactos';

  // 1. Cargar lista de contactos al montar el componente (GET)
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((err) => console.error('Error al cargar contactos:', err));
  }, []);

  // 2. Guardar un nuevo contacto en db.json (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre || !telefono) return;

    const newContact = { nombre, telefono };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newContact),
      });
      const savedContact = await res.json();
      
      // Actualizar estado local con el nuevo contacto
      setContacts([...contacts, savedContact]);
      setNombre('');
      setTelefono('');
    } catch (err) {
      console.error('Error al guardar contacto:', err);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>Lista de Contactos</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Agregar Contacto
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {contacts.map((contact) => (
          <li key={contact.id} style={{ borderBottom: '1px solid #ccc', padding: '8px 0' }}>
            <strong>{contact.nombre}</strong> - {contact.telefono}
          </li>
        ))}
      </ul>
    </div>
  );
}
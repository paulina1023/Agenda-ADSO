import React from 'react';

function Saludo() {
  let curso = "React";

  return (
    <section className="w-full mb-6">
      <div className="rounded-2xl p-6 bg-gradient-to-r from-pink-100 via-white to-indigo-50 shadow-xl border border-pink-200">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-full bg-white shadow-md">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M12 2L15 8H9L12 2Z" fill="#ec4899"/>
              <path d="M12 22L9 16H15L12 22Z" fill="#7c3aed"/>
              <circle cx="12" cy="12" r="3" fill="#f97316"/>
            </svg>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">Bienvenido al curso de <span className="text-pink-600">{curso}</span> 💻</h2>
            <p className="text-sm text-gray-600">Crea y gestiona contactos usando React + Tailwind</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Saludo;
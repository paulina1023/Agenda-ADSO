import React from 'react';

function Saludo() {
  const curso = "React";

  return (
    <div className="rounded-[1.75rem] bg-gradient-to-br from-rose-100 via-rose-50 to-rose-100 p-6 shadow-2xl shadow-rose-100/20 text-rose-900 ring-1 ring-white/20 animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-rose-500/80">Bienvenida</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-rose-900">
            Bienvenido al curso de <span className="text-rose-800">{curso}</span>
          </h2>
        </div>
        <div className="inline-flex items-center rounded-full bg-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-rose-800 ring-1 ring-white/20">
          ADSO v4
        </div>
      </div>
      <p className="mt-4 text-sm text-cyan-100/85">
        
      </p>
    </div>
  );
}

export default Saludo;
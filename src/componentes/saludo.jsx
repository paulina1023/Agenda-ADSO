import React from 'react';

function Saludo() {
  let curso = "React";

  return (
    <div className="card-saludo">
      <h2>
        Bienvenido al curso de <span className="highlight-curso">{curso}</span> 💻
      </h2>
      <p>Estamos aprendiendo componentes</p>
    </div>
  );
}

export default Saludo;
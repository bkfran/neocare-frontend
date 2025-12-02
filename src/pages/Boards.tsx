import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import "./Boards.css";

const Boards: React.FC = () => {
  return (
    <div className="board-container">
      {/* CABECERA */}
      <Header />

      {/* CONTENEDOR: SIDEBAR + TABLERO */}
      <div className="content">
        
        {/* SIDEBAR A LA IZQUIERDA */}
        <Sidebar />

        {/* TABLERO (COLUMNAS) A LA DERECHA */}
        <div className="kanban">

          {/* Columna Por Hacer */}
          <div className="column">
            <h2>Por Hacer</h2>
            <div className="cards">
              {/* Aquí irán las tarjetas */}
            </div>
          </div>

          {/* Columna En Curso */}
          <div className="column">
            <h2>En Curso</h2>
            <div className="cards">
              {/* Aquí irán las tarjetas */}
            </div>
          </div>

          {/* Columna Hecho */}
          <div className="column">
            <h2>Hecho</h2>
            <div className="cards">
              {/* Aquí irán las tarjetas */}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Boards;

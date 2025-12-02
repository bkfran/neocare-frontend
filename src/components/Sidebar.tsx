import React from "react";
import "./Sidebar.css";

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Menú</h2>

      <ul className="sidebar-list">
        <li>🏷️ Tablero</li>
        <li>⏱️ Mis horas</li>
        <li>📊 Informe</li>
        <li>⚙️ Configuración</li>
      </ul>
    </aside>
  );
};

export default Sidebar;

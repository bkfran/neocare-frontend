import React from "react";
import "./Header.css";

const Header: React.FC = () => {
  // Simulación de usuario logueado
  const userName = "Juan Pérez"; // <- lo reemplazaremos por el nombre real con JWT

  return (
    <header className="header">
      <h1 className="header-title">NeoCare Health</h1>

      <div className="header-right">
        <span className="user-name">{userName}</span>

        <button
          className="logout-button"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
};

export default Header;


// Importa React (necesario para usar JSX)
import React from "react";
// Importa la función que permite renderizar la aplicación en el DOM
import ReactDOM from "react-dom/client";

// Importa las herramientas de React Router para gestionar las rutas
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importación de las páginas principales
import Login from "./pages/login";   // Página de inicio de sesión
import Boards from "./pages/Boards"; // Página del tablero (vista protegida)

// Importación de estilos globales
import "./index.css";

// Punto de entrada de la aplicación React.
// ReactDOM.createRoot monta la app dentro del elemento HTML con id="root".
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* StrictMode ayuda a detectar errores y buenas prácticas durante el desarrollo */}
    <BrowserRouter>
      {/* Sistema de rutas de la aplicación */}
      <Routes>
        {/* Ruta raíz: muestra la pantalla de login */}
        <Route path="/" element={<Login />} />

        {/* Ruta del tablero: se mostrará tras iniciar sesión correctamente */}
        <Route path="/boards" element={<Boards />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

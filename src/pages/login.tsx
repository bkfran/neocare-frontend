// Importamos React y el hook useState para manejar estados locales (email y password)
import React, { useState } from "react";

// Importamos useNavigate para poder redirigir al usuario a otra página tras el login
import { useNavigate } from "react-router-dom";

// Imagen de fondo para la pantalla de login
import fondo from "../assets/fondo.jpg";

// Estilos específicos de la página de login
import "./login.css";


// Componente funcional de la pantalla de Login
const Login: React.FC = () => {

  // Hook para navegar entre páginas (React Router)
  const navigate = useNavigate();

  // Estados para almacenar el email y la contraseña introducidos por el usuario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  // Función que se ejecuta cuando el usuario envía el formulario
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue por defecto

    // Actualmente solo mostramos los datos en consola
    // Más adelante aquí se enviará la petición al backend (FastAPI)
    console.log("Email:", email);
    console.log("Password:", password);

    // 🔵 Redirige al usuario a la página del tablero
    // (En el futuro solo debe navegar si el backend valida las credenciales correctamente)
    navigate("/boards");
  };


  // Renderizado del formulario de login
  return (
    <div
      className="login-container"
      // Añadimos la imagen de fondo como estilo inline
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Iniciar Sesión</h2>

        {/* Campo de entrada para el email */}
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)} // Actualiza el estado email
          required
        />

        {/* Campo de entrada para la contraseña */}
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)} // Actualiza el estado password
          required
        />

        {/* Botón para enviar el formulario */}
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
};

// Exportamos el componente para usarlo en el enrutado (main.tsx)
export default Login;

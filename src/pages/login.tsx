import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // <-- IMPORTANTE
import fondo from "../assets/fondo.jpg";
import "./login.css";

const Login: React.FC = () => {
  const navigate = useNavigate(); // <-- ACTIVAMOS LA NAVEGACIÓN

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Email:", email);
    console.log("Password:", password);

    // 🔵 Redirige al tablero
    navigate("/boards");
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Iniciar Sesión</h2>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
};

export default Login;


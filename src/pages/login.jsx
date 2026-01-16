import React from "react";

const Login = ({ onLogin }) => {
  return (
    <div className="login">
      <h2>Por favor accede con tu cuenta</h2>

      <input type="text" placeholder="Nombre de usuario" />
      <input type="email" placeholder="Correo Electrónico" />
      <input type="password" placeholder="Contraseña" />

      <div>
        <input type="radio" checked readOnly /> Entrar a mi cuenta
        <input type="radio" style={{ marginLeft: "10px" }} /> Crear cuenta
      </div>

      <button onClick={onLogin}>Acceder</button>
    </div>
  );
};

export default Login;



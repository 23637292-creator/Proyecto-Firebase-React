import React, { useState } from "react";
import Login from "./pages/login";
import Productos from "./pages/productos";

function App() {
  const [login, setLogin] = useState(false);

  return login ? <Productos /> : <Login onLogin={() => setLogin(true)} />;
}

export default App;






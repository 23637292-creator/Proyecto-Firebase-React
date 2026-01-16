import React, { useState } from "react";
import FormProducto from "../components/FormProducto";
import TablaProductos from "../components/TablaProductos";

const Productos = () => {
  const [mostrar, setMostrar] = useState(false);
  const [editar, setEditar] = useState(null);

  const editarProducto = (producto) => {
    setEditar(producto);
    setMostrar(true);
  };

  return (
    <div>
      <h2>Productos</h2>

      <button onClick={() => { setEditar(null); setMostrar(true); }}>
        Nuevo
      </button>

      {mostrar && (
        <FormProducto
          cerrar={() => setMostrar(false)}
          productoEditar={editar}
        />
      )}

      <TablaProductos editarProducto={editarProducto} />
    </div>
  );
};

export default Productos;


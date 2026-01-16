import React, { useState, useEffect } from "react";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

const FormProducto = ({ cerrar, productoEditar }) => {
  const [producto, setProducto] = useState({
    nombre: "",
    precio: "",
    prepara: "",
    categoria: ""
  });

  useEffect(() => {
    if (productoEditar) {
      setProducto(productoEditar);
    }
  }, [productoEditar]);

  const guardar = async () => {
    if (producto.id) {
      const ref = doc(db, "productos", producto.id);
      await updateDoc(ref, {
        nombre: producto.nombre,
        precio: producto.precio,
        prepara: producto.prepara,
        categoria: producto.categoria
      });
      alert("Producto actualizado");
    } else {
      await addDoc(collection(db, "productos"), producto);
      alert("Producto guardado");
    }
    cerrar();
  };

  return (
    <div className="modal">
      <h3>{producto.id ? "Editar producto" : "Nuevo producto"}</h3>

      <input
        placeholder="Nombre"
        value={producto.nombre}
        onChange={e => setProducto({ ...producto, nombre: e.target.value })}
      />
      <input
        placeholder="Precio"
        value={producto.precio}
        onChange={e => setProducto({ ...producto, precio: e.target.value })}
      />
      <input
        placeholder="¿Se prepara?"
        value={producto.prepara}
        onChange={e => setProducto({ ...producto, prepara: e.target.value })}
      />
      <input
        placeholder="Categoría"
        value={producto.categoria}
        onChange={e => setProducto({ ...producto, categoria: e.target.value })}
      />

      <br />
      <button onClick={cerrar}>Cerrar</button>
      <button onClick={guardar}>Guardar</button>
    </div>
  );
};

export default FormProducto;

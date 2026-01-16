import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

const TablaProductos = ({ editarProducto }) => {
  const [productos, setProductos] = useState([]);

  const cargar = async () => {
    const querySnapshot = await getDocs(collection(db, "productos"));
    setProductos(
      querySnapshot.docs.map(d => ({ id: d.id, ...d.data() }))
    );
  };

  const eliminar = async (id) => {
    if (confirm("¿Eliminar producto?")) {
      await deleteDoc(doc(db, "productos", id));
      cargar();
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productos.map(p => (
          <tr key={p.id}>
            <td>{p.nombre}</td>
            <td>{p.precio}</td>
            <td>
              <button onClick={() => editarProducto(p)}>Editar</button>
              <button onClick={() => eliminar(p.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TablaProductos;


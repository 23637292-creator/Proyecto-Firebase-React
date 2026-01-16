import React, { useState } from "react";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

const EliminarDatos = () => {
  const [id, setId] = useState("");

  const eliminar = async () => {
    try {
      await deleteDoc(doc(db, "alumnos", id));
      alert("Registro eliminado");
      setId("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Eliminar Datos</h2>
      <input
        type="text"
        placeholder="ID del documento"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <br /><br />
      <button onClick={eliminar}>Eliminar</button>
    </div>
  );
};

export default EliminarDatos;


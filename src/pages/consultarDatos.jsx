import React, { useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

const ConsultarDatos = () => {
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");

  const consultar = async () => {
    const docRef = doc(db, "alumnos", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setNombre(docSnap.data().nombre);
    } else {
      alert("No existe el documento");
    }
  };

  return (
    <div>
      <h2>Consultar Datos</h2>
      <input
        type="text"
        placeholder="ID del documento"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <br /><br />
      <button onClick={consultar}>Consultar</button>

      {nombre && <p>Nombre: {nombre}</p>}
    </div>
  );
};

export default ConsultarDatos;


import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const InsertarDatos = () => {
  const [nombre, setNombre] = useState("");

  const guardar = async () => {
    try {
      await addDoc(collection(db, "alumnos"), {
        nombre: nombre
      });
      alert("Datos guardados en Firebase");
      setNombre("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Insertar Datos</h2>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre del alumno"
      />
      <br /><br />
      <button onClick={guardar}>Guardar</button>
    </div>
  );
};

export default InsertarDatos;


import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const MostrarDatos = () => {
  const [alumnos, setAlumnos] = useState([]);

  const obtenerDatos = async () => {
    const querySnapshot = await getDocs(collection(db, "alumnos"));
    const datos = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setAlumnos(datos);
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  return (
    <div>
      <h2>Mostrar Datos</h2>
      <ul>
        {alumnos.map(alumno => (
          <li key={alumno.id}>
            {alumno.nombre} <small>({alumno.id})</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MostrarDatos;


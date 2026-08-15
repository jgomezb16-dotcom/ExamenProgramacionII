import { createContext, ReactNode, useContext, useState } from "react";

// 1) La interface define la FORMA que debe tener cada estudiante.
export interface Estudiante {
  id: number;
  nombre: string;
  carrera: string;
}

// 2) Tipo de lo que el contexto va a exponer a las pantallas.
interface StudentsContextType {
  estudiantes: Estudiante[];
  agregarEstudiante: () => void;
}

// 3) Creamos el contexto (arranca indefinido; lo validamos en el hook).
const StudentsContext = createContext<StudentsContextType | undefined>(undefined);

// 4) Lista inicial con al menos 4 estudiantes (requisito del examen).
const estudiantesIniciales: Estudiante[] = [
  { id: 1, nombre: "Ana López", carrera: "Ingeniería en Sistemas" },
  { id: 2, nombre: "Carlos Pérez", carrera: "Ingeniería en Sistemas" },
  { id: 3, nombre: "María García", carrera: "Ingeniería en Sistemas" },
  { id: 4, nombre: "Luis Ramírez", carrera: "Ingeniería en Sistemas" },
];

// 5) Provider: guarda el estado y lo comparte con toda la app.
export function StudentsProvider({ children }: { children: ReactNode }) {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(estudiantesIniciales);

  const agregarEstudiante = () => {
    const nuevoId = estudiantes.length + 1;
    const nuevo: Estudiante = {
      id: nuevoId,
      nombre: `Estudiante ${nuevoId}`,
      carrera: "Ingeniería en Sistemas",
    };
    // Creamos un arreglo NUEVO (no mutamos el anterior) para que React repinte.
    setEstudiantes((prev) => [...prev, nuevo]);
  };

  return (
    <StudentsContext.Provider value={{ estudiantes, agregarEstudiante }}>
      {children}
    </StudentsContext.Provider>
  );
}

// 6) Hook para consumir el contexto de forma segura desde cualquier pantalla.
export function useStudents() {
  const context = useContext(StudentsContext);
  if (!context) {
    throw new Error("useStudents debe usarse dentro de <StudentsProvider>");
  }
  return context;
}
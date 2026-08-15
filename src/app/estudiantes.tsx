import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useStudents } from "../context/StudentsContext";

export default function EstudiantesScreen() {
  // Tomamos la lista y la función desde el contexto compartido.
  const { estudiantes, agregarEstudiante } = useStudents();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de estudiantes</Text>

      {/* .map() recorre el arreglo y dibuja una tarjeta por estudiante
          (igual que la diapositiva "Arreglos y map"). */}
      <ScrollView>
        {estudiantes.map((estudiante) => (
          <View key={estudiante.id} style={styles.tarjeta}>
            <Text style={styles.nombre}>{estudiante.nombre}</Text>
            <Text style={styles.carrera}>{estudiante.carrera}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Evento onPress con función flecha, como en la diapositiva de Eventos. */}
      <Pressable style={styles.boton} onPress={agregarEstudiante}>
        <Text style={styles.botonTexto}>+ Agregar estudiante</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 16,
  },
  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#2563EB",
  },
  nombre: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  carrera: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },
  boton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  botonTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
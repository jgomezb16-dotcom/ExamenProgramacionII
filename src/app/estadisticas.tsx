import { StyleSheet, Text, View } from "react-native";
import { useStudents } from "../context/StudentsContext";

export default function EstadisticasScreen() {
  // Leemos la MISMA lista del contexto; por eso el número se actualiza
  // automáticamente cuando se agrega un estudiante en la Tab 2.
  const { estudiantes } = useStudents();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Estadísticas</Text>

      <View style={styles.tarjeta}>
        <Text style={styles.numero}>{estudiantes.length}</Text>
        <Text style={styles.etiqueta}>estudiantes registrados</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    padding: 24,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 24,
  },
  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 40,
    paddingHorizontal: 60,
    alignItems: "center",
  },
  numero: {
    fontSize: 72,
    fontWeight: "800",
    color: "#2563EB",
  },
  etiqueta: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 8,
  },
});
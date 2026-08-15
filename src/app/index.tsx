import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function InicioScreen() {
  // Estado del contador administrado con useState.
  const [contador, setContador] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.appNombre}>ExamenProgramacionII</Text>

      <Text style={styles.label}>Contador</Text>
      <Text style={styles.contador}>{contador}</Text>

      {/* Al presionar, actualizamos el estado -> se vuelve a renderizar. */}
      <Pressable style={styles.boton} onPress={() => setContador(contador + 1)}>
        <Text style={styles.botonTexto}>Incrementar</Text>
      </Pressable>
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
  appNombre: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 32,
  },
  label: {
    fontSize: 16,
    color: "#64748B",
  },
  contador: {
    fontSize: 64,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 24,
  },
  boton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  botonTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
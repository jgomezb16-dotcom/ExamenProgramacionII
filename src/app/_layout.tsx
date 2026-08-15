import { Tabs } from "expo-router";
import { StudentsProvider } from "../context/StudentsContext";

export default function TabLayout() {
  return (
    // El provider envuelve TODO para que las 3 tabs compartan la lista de estudiantes.
    <StudentsProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#2563EB",
          headerStyle: { backgroundColor: "#2563EB" },
          headerTintColor: "#FFFFFF",
        }}
      >
        {/* Cada Screen apunta a un archivo dentro de src/app/ */}
        <Tabs.Screen name="index" options={{ title: "Inicio" }} />
        <Tabs.Screen name="estudiantes" options={{ title: "Estudiantes" }} />
        <Tabs.Screen name="estadisticas" options={{ title: "Estadísticas" }} />
      </Tabs>
    </StudentsProvider>
  );
}
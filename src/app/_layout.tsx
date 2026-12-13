import { Stack } from "expo-router";
import { LugaresProvider } from "../context/LugaresContext";

export default function RootLayout() {
  return (
    <LugaresProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0F172A" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "700" },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Inicio" }} />
        <Stack.Screen name="nuevo" options={{ title: "Registrar Lugar" }} />
        <Stack.Screen
          name="detalle/[id]"
          options={{ title: "Detalle del Lugar" }}
        />
      </Stack>
    </LugaresProvider>
  );
}

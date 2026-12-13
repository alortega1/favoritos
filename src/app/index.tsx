import { useRouter } from "expo-router";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LugarCard } from "../components/LugarCard";
import { useLugares } from "../context/LugaresContext";
import { Lugar } from "../types/lugar";

export default function ListadoLugaresScreen() {
  const router = useRouter();
  const { lugares, eliminarLugar } = useLugares();

  const confirmarEliminacion = (lugar: Lugar) => {
    Alert.alert(
      "Eliminar lugar",
      `¿Estás seguro de que deseas eliminar "${lugar.nombre}" de tus lugares favoritos?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => eliminarLugar(lugar.id),
        },
      ],
    );
  };

  const irADetalle = (id: number) => {
    router.push({
      pathname: "/detalle/[id]",
      params: { id: id.toString() },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MIS LUGARES FAVORITOS</Text>
        <Text style={styles.headerSubtitle}>
          {lugares.length}{" "}
          {lugares.length === 1 ? "lugar registrado" : "lugares registrados"}
        </Text>
      </View>

      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <LugarCard
            lugar={item}
            onVerDetalle={irADetalle}
            onEliminar={confirmarEliminacion}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No hay lugares registrados</Text>
            <Text style={styles.emptyText}>
              Presiona el botón "+ Nuevo Lugar" para agregar tu primer destino.
            </Text>
          </View>
        }
      />

      <Pressable
        style={({ pressed }) => [
          styles.fabButton,
          pressed && styles.fabButtonPressed,
        ]}
        onPress={() => router.push("/nuevo")}
      >
        <Text style={styles.fabText}>+ Nuevo Lugar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  header: {
    backgroundColor: "#0F172A",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.6,
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    paddingBottom: 95,
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 24,
    marginTop: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
  },
  fabButton: {
    position: "absolute",
    right: 20,
    bottom: 24,
    backgroundColor: "#16A34A",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 30,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  fabButtonPressed: {
    backgroundColor: "#15803D",
  },
  fabText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },
});

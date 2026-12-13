import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLugares } from "../../context/LugaresContext";

export default function DetalleLugarScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { obtenerLugarPorId } = useLugares();

  const lugarId = Number(id);
  const lugar = obtenerLugarPorId(lugarId);

  if (!lugar) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundTitle}>Lugar no encontrado</Text>
        <Text style={styles.notFoundText}>
          El destino seleccionado no existe o fue eliminado de la lista.
        </Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Volver al Listado</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.detailCard}>
        <View style={styles.topBadge}>
          <Text style={styles.topBadgeText}>{lugar.categoria}</Text>
        </View>

        <Text style={styles.title}>📍 {lugar.nombre}</Text>

        <View style={styles.infoBlock}>
          <Text style={styles.fieldLabel}>CIUDAD</Text>
          <Text style={styles.fieldValue}>{lugar.ciudad}</Text>
        </View>

        <View style={styles.infoBlock}>
          <Text style={styles.fieldLabel}>CATEGORÍA</Text>
          <Text style={styles.fieldValue}>{lugar.categoria}</Text>
        </View>

        <View style={styles.infoBlock}>
          <Text style={styles.fieldLabel}>DESCRIPCIÓN</Text>
          <Text style={styles.descriptionValue}>{lugar.descripcion}</Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Volver al Listado</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  detailCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  topBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 12,
  },
  topBadgeText: {
    color: "#1D4ED8",
    fontWeight: "700",
    fontSize: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 18,
  },
  infoBlock: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#64748B",
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F172A",
  },
  descriptionValue: {
    fontSize: 15,
    color: "#334155",
    lineHeight: 22,
  },
  backButton: {
    backgroundColor: "#0F172A",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  backButtonPressed: {
    backgroundColor: "#334155",
  },
  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  notFoundContainer: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 8,
  },
  notFoundText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },
});

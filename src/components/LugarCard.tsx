import { Pressable, StyleSheet, Text, View } from "react-native";
import { Lugar } from "../types/lugar";

interface LugarCardProps {
  lugar: Lugar;
  onVerDetalle: (id: number) => void;
  onEliminar: (lugar: Lugar) => void;
}

export function LugarCard({ lugar, onVerDetalle, onEliminar }: LugarCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.nombre}>📍 {lugar.nombre}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{lugar.categoria}</Text>
        </View>
      </View>

      <Text style={styles.infoText}>
        <Text style={styles.label}>Ciudad: </Text>
        {lugar.ciudad}
      </Text>

      <Text style={styles.infoText}>
        <Text style={styles.label}>Categoría: </Text>
        {lugar.categoria}
      </Text>

      <View style={styles.actionsRow}>
        <Pressable
          style={({ pressed }) => [
            styles.btnDetalle,
            pressed && styles.btnDetallePressed,
          ]}
          onPress={() => onVerDetalle(lugar.id)}
        >
          <Text style={styles.btnDetalleText}>Ver Detalle</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.btnEliminar,
            pressed && styles.btnEliminarPressed,
          ]}
          onPress={() => onEliminar(lugar)}
        >
          <Text style={styles.btnEliminarText}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    flex: 1,
  },
  badge: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1D4ED8",
  },
  infoText: {
    fontSize: 14,
    color: "#334155",
    marginBottom: 4,
  },
  label: {
    fontWeight: "700",
    color: "#0F172A",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  btnDetalle: {
    flex: 1,
    backgroundColor: "#0284C7",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  btnDetallePressed: {
    backgroundColor: "#0369A1",
  },
  btnDetalleText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
  btnEliminar: {
    flex: 1,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  btnEliminarPressed: {
    backgroundColor: "#FEE2E2",
  },
  btnEliminarText: {
    color: "#DC2626",
    fontWeight: "700",
    fontSize: 14,
  },
});

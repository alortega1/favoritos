import { useRouter } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useLugares } from "../context/LugaresContext";

const CATEGORIAS_SUGERIDAS = [
  "Naturaleza",
  "Cultura",
  "Aventura",
  "Playa",
  "Gastronomía",
];

export default function NuevoLugarScreen() {
  const router = useRouter();
  const { agregarLugar } = useLugares();

  const [nombre, setNombre] = useState<string>("");
  const [ciudad, setCiudad] = useState<string>("");
  const [categoria, setCategoria] = useState<string>("");
  const [descripcion, setDescripcion] = useState<string>("");
  const [errorMensaje, setErrorMensaje] = useState<string>("");

  const handleGuardar = () => {
    if (
      !nombre.trim() ||
      !ciudad.trim() ||
      !categoria.trim() ||
      !descripcion.trim()
    ) {
      setErrorMensaje("Debe completar todos los campos.");
      return;
    }

    setErrorMensaje("");
    agregarLugar({
      nombre: nombre.trim(),
      ciudad: ciudad.trim(),
      categoria: categoria.trim(),
      descripcion: descripcion.trim(),
    });

    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formCard}>
          <Text style={styles.title}>Agregar Nuevo Destino</Text>
          <Text style={styles.subtitle}>
            Completa todos los campos para guardar el lugar en tu lista.
          </Text>

          {errorMensaje !== "" && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>⚠️ {errorMensaje}</Text>
            </View>
          )}

          <Text style={styles.label}>Nombre del lugar *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Quilotoa, Galápagos, Cuenca..."
            placeholderTextColor="#94A3B8"
            value={nombre}
            onChangeText={(text) => {
              setNombre(text);
              if (errorMensaje) setErrorMensaje("");
            }}
          />

          <Text style={styles.label}>Ciudad *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Pujilí, Puerto Ayora, Cuenca..."
            placeholderTextColor="#94A3B8"
            value={ciudad}
            onChangeText={(text) => {
              setCiudad(text);
              if (errorMensaje) setErrorMensaje("");
            }}
          />

          <Text style={styles.label}>Categoría *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Naturaleza, Cultura, Aventura..."
            placeholderTextColor="#94A3B8"
            value={categoria}
            onChangeText={(text) => {
              setCategoria(text);
              if (errorMensaje) setErrorMensaje("");
            }}
          />

          <View style={styles.chipsRow}>
            {CATEGORIAS_SUGERIDAS.map((cat) => (
              <Pressable
                key={cat}
                style={[styles.chip, categoria === cat && styles.chipSelected]}
                onPress={() => {
                  setCategoria(cat);
                  if (errorMensaje) setErrorMensaje("");
                }}
              >
                <Text
                  style={[
                    styles.chipText,
                    categoria === cat && styles.chipTextSelected,
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Descripción corta *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe por qué te gustaría visitar o recordar este lugar..."
            placeholderTextColor="#94A3B8"
            value={descripcion}
            onChangeText={(text) => {
              setDescripcion(text);
              if (errorMensaje) setErrorMensaje("");
            }}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.saveButtonPressed,
            ]}
            onPress={handleGuardar}
          >
            <Text style={styles.saveButtonText}>Guardar Lugar</Text>
          </Pressable>

          <Pressable style={styles.cancelButton} onPress={() => router.back()}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 16,
  },
  errorBox: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FCA5A5",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  errorText: {
    color: "#B91C1C",
    fontWeight: "700",
    fontSize: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: "#0F172A",
  },
  textArea: {
    minHeight: 96,
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
    marginBottom: 4,
  },
  chip: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  chipSelected: {
    backgroundColor: "#0284C7",
    borderColor: "#0284C7",
  },
  chipText: {
    fontSize: 12,
    color: "#334155",
    fontWeight: "600",
  },
  chipTextSelected: {
    color: "#FFFFFF",
  },
  saveButton: {
    backgroundColor: "#16A34A",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 22,
  },
  saveButtonPressed: {
    backgroundColor: "#15803D",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  cancelButton: {
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 8,
  },
  cancelButtonText: {
    color: "#64748B",
    fontSize: 14,
    fontWeight: "600",
  },
});

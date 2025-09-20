import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { getRecetaRandom } from "../lib/api";

export function RecetaRandom() {
  const [receta, setReceta] = useState(null);
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    async function loadData() {
      const randomReceta = await getRecetaRandom();
      setReceta(randomReceta);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#003A70" />
        <Text style={{ marginTop: 10 }}>Cargando receta random...</Text>
      </View>
    );
  }

  if (!receta) {
    return (
      <View style={styles.center}>
        <Text>No se pudo cargar la receta</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <StatusBar style="dark" />
      <Image source={{ uri: receta.strMealThumb }} style={styles.image} />
      <Text style={styles.name}>{receta.strMeal}</Text>
      <Text style={styles.category}>Categoría: {receta.strCategory}</Text>
      <Text style={styles.instructions}>{receta.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#95A672",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#455942",
    textAlign: "center",
  },
  category: {
    fontSize: 14,
    backgroundColor: "#BE641D",
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    color: "#fff",
    fontWeight: "600",
    marginBottom: 16,
  },
  instructions: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "justify",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});

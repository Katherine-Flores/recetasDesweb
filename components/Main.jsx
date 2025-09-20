import { useEffect, useState } from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { getRecetas } from "../lib/api";
import { RecetaCard } from "./RecetaCard";

export function Main() {
  const [recetas, setRecetas] = useState([]);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  useEffect(() => {
    async function loadData() {
      const list = await getRecetas();
      setRecetas(list || []);
    }
    loadData();
  }, []);

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <Text style={styles.title}>Recetas Desweb</Text>
      <FlatList
        data={recetas}
        keyExtractor={(item) => item.idMeal.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <RecetaCard
            receta={item}
            onPress={() => navigation.navigate("RecetaRandom")}
          />
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              © 2025 Hecho por Katherine Flores
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#475886",
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFB",
    marginBottom: 10,
    marginLeft: 10,
  },
  footer: {
    padding: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#fffffb",
    fontStyle: "italic",
  },
});

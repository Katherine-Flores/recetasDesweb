import { Pressable, Text, Image, StyleSheet, View } from "react-native";

export function RecetaCard({ receta, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: receta.strMealThumb }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{receta.strMeal}</Text>
        <Text style={styles.category}>{receta.strCategory}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    padding: 10,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    elevation: 3,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  info: {
    marginTop: 8,
    alignItems: "center",
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  category: {
    marginTop: 4,
    fontSize: 14,
    color: "#555",
  },
});

import { View, Text, StyleSheet } from "react-native";

export default function CategoryCard({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{item.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginRight: 10,
    elevation: 3,
  },
  text: {
    fontWeight: "bold",
  },
});
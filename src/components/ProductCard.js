import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <Text numberOfLines={1} style={styles.title}>
        {item.title}
      </Text>

      <View style={styles.ratingRow}>
        <Ionicons name="star" size={14} color="#f5a623" />
        <Text style={styles.rating}>{item.rating}</Text>
      </View>

      <Text style={styles.price}>₹ {item.price}</Text>

      <Text style={styles.discount}>
        {item.discount}% OFF
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 8,
    borderRadius: 12,
    padding: 10,
    elevation: 4,
  },
  image: {
    height: 120,
    resizeMode: "contain",
    marginBottom: 8,
  },
  title: {
    fontWeight: "600",
    fontSize: 14,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  rating: {
    marginLeft: 4,
    fontSize: 12,
  },
  price: {
    fontSize: 15,
    fontWeight: "bold",
  },
  discount: {
    color: "green",
    fontSize: 12,
  },
});

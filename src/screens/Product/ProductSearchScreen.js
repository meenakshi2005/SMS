import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

/* ================= COLORS ================= */
const COLORS = {
  primary: "#625fad",
  background: "#f8fafc",
  card: "#ffffff",
  border: "#e5e7eb",
  text: "#111827",
};

/* ================= SCREEN ================= */
export default function ProductSearchScreen() {
  const [productId, setProductId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!productId.trim()) {
      Alert.alert("Validation", "Please enter Product ID");
      return;
    }

    try {
      setLoading(true);

      // 🔹 API CALL
      const response = await fetch(
        `https://your-api-url.com/product/${productId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Product not found");
      }

      console.log("PRODUCT DATA =>", data);
      Alert.alert("Success", "Product found successfully");
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Search Product</Text>

      {/* Input + Search */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Product ID"
          value={productId}
          onChangeText={setProductId}
        />

        <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Ionicons name="search" size={22} color="#fff" />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    overflow: "hidden",
  },
  input: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.text,
  },
  searchBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});

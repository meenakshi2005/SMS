import React, { useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useCart } from "../context/CartContext";

export default function CustomHeader({ title }) {
  const navigation = useNavigation();
  const cartContext = useCart();

  const cartCount = cartContext?.cartCount ?? 0;
  const fetchCartCount = cartContext?.fetchCartCount;

  const goToCart = () => {
    navigation.navigate("Main", {
      screen: "Cart",
    });
  };

  /* 🔄 Always sync cart count when screen comes into focus */
  useFocusEffect(
    useCallback(() => {
      if (typeof fetchCartCount === "function") {
        fetchCartCount();
      }
    }, [fetchCartCount])
  );

  return (
    <View style={styles.header}>
      {/* LEFT SECTION */}
      <View style={styles.leftSection}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>

      {/* RIGHT ACTIONS */}
      <View style={styles.headerActions}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons
            name="notifications-outline"
            size={24}
            color="#0F172A"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={goToCart}
        >
          <Ionicons name="cart-outline" size={24} color="#0F172A" />

          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {cartCount > 99 ? "99+" : cartCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#625fad",
  },

  headerActions: {
    flexDirection: "row",
    gap: 12,
  },

  iconButton: {
    position: "relative",
    padding: 6,
  },

  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: "#00a6ff",
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});

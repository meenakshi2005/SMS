import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";

export default function HomeHeader({
  navigation,
  notificationCount = 0,
  onPressNotification,
  onPressLocation,
}) {
  // ✅ Safe extraction from context
  const { cartCount = 0 } = useCart() || {};

  return (
    <View style={styles.header}>
      {/* LOCATION */}
      <TouchableOpacity
        style={styles.locationBox}
        activeOpacity={0.8}
        onPress={onPressLocation}
      >
        <View style={styles.locationIcon}>
          <Ionicons name="location-sharp" size={18} color="#625fad" />
        </View>
        <View>
          <Text style={styles.deliverText}>Deliver to</Text>
          <Text style={styles.addressText}>London, UK</Text>
        </View>
      </TouchableOpacity>

      {/* ACTIONS */}
      <View style={styles.headerActions}>
        {/* NOTIFICATION */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onPressNotification}
        >
          <Ionicons name="notifications-outline" size={24} color="#0F172A" />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {notificationCount > 99 ? "99+" : notificationCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* CART */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation?.navigate("Cart")}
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  locationBox: {
    flexDirection: "row",
    alignItems: "center",
  },

  locationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#625fad20",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  deliverText: {
    fontSize: 12,
    color: "#64748B",
  },

  addressText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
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

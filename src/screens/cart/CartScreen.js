import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Alert,
  Vibration,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import HomeHeader from "../../components/HomeHeader";
import {
  getCart,
  removeCartItem,
  clearCart,
  updateCartItemQty,
} from "../../api/product.api";
import { useCart } from "../../context/CartContext";

/* ===== THEME ===== */
const COLORS = {
  primary: "#625fad",
  background: "#f8fafc",
  card: "#ffffff",
  text: "#111827",
  muted: "#6b7280",
  error: "#dc2626",
};

export default function CartScreen() {
  const navigation = useNavigation();
  const { onItemRemoved, onCartCleared, fetchCartCount } = useCart();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingItemId, setProcessingItemId] = useState(null);

  useEffect(() => {
    fetchCart();
  }, []);

  /* ===== FETCH CART ===== */
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await getCart();

      const formatted = res.data.items.map((item) => ({
        id: item.cartItemId,
        variantId: item.variant.id,
        callNameOfProduct: item.variant.productName,
        brandName: item.variant.brandName,
        materialTypeName: item.variant.materialTypeName || "-",
        colorName: item.variant.colorName || "-",
        size: item.variant.size || "-",
        rate: Number(item.variant.rate),
        qty: item.qty,
      }));

      setCart(formatted);
      fetchCartCount();
    } catch {
      Alert.alert("Error", "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  /* ===== UPDATE QTY ===== */
  const toggleQty = async (cartItemId, type) => {
    if (processingItemId === cartItemId) return;

    const item = cart.find((i) => i.id === cartItemId);
    if (!item) return;

    const newQty =
      type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1);

    if (newQty === item.qty) return;

    try {
      setProcessingItemId(cartItemId);
      Vibration.vibrate(10);

      await updateCartItemQty(cartItemId, newQty);

      setCart((prev) =>
        prev.map((i) =>
          i.id === cartItemId ? { ...i, qty: newQty } : i
        )
      );

      fetchCartCount();
    } catch {
      Alert.alert("Error", "Qty update failed");
    } finally {
      setProcessingItemId(null);
    }
  };

  /* ===== REMOVE ITEM ===== */
  const handleRemoveItem = (cartItemId) => {
    Alert.alert("Remove Item", "Remove this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: async () => {
          try {
            setProcessingItemId(cartItemId);
            await removeCartItem(cartItemId);

            setCart((prev) =>
              prev.filter((item) => item.id !== cartItemId)
            );

            onItemRemoved();
            fetchCartCount();
          } catch {
            Alert.alert("Error", "Remove failed");
          } finally {
            setProcessingItemId(null);
          }
        },
      },
    ]);
  };

  /* ===== CLEAR CART ===== */
  const handleClearCart = () => {
    Alert.alert("Clear Cart", "Clear all cart items?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          try {
            setLoading(true);
            await clearCart();
            setCart([]);
            onCartCleared();
            fetchCartCount();
          } catch {
            Alert.alert("Error", "Failed to clear cart");
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  /* ===== TOTAL ===== */
  const { totalQty, totalAmount } = useMemo(() => {
    let qty = 0;
    let amount = 0;

    cart.forEach((i) => {
      qty += i.qty;
      amount += i.qty * i.rate;
    });

    return { totalQty: qty, totalAmount: amount };
  }, [cart]);

  /* ===== PLACE ORDER ===== */
  const handlePlaceOrder = () => {
    navigation.navigate("Checkout", {
      orderItems: cart,
    });
  };

  /* ===== RENDER ITEM ===== */
  const renderCartItem = ({ item }) => {
    const loadingItem = processingItemId === item.id;

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.callNameOfProduct}</Text>
            <Text style={styles.brand}>{item.brandName}</Text>

            <Text style={styles.price}>₹{item.rate}</Text>
            <Text style={styles.subtotal}>
              Subtotal: ₹{item.rate * item.qty}
            </Text>
          </View>

          <View style={styles.right}>
            <View style={styles.qtyBox}>
              <TouchableOpacity
                disabled={loadingItem}
                onPress={() => toggleQty(item.id, "dec")}
              >
                <Text style={styles.qtyText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qtyValue}>{item.qty}</Text>

              <TouchableOpacity
                disabled={loadingItem}
                onPress={() => toggleQty(item.id, "inc")}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              disabled={loadingItem}
              onPress={() => handleRemoveItem(item.id)}
            >
              <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <HomeHeader />

      {loading ? (
        <ActivityIndicator style={{ marginTop: 50 }} />
      ) : (
        <>
          <View style={styles.clearRow}>
            <TouchableOpacity onPress={handleClearCart}>
              <Text style={styles.clearText}>Clear Cart</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderCartItem}
            contentContainerStyle={{ paddingBottom: 140 }}
          />

          <View style={styles.checkoutBar}>
            <View>
              <Text style={styles.count}>{totalQty} items</Text>
              <Text style={styles.total}>₹{totalAmount}</Text>
            </View>

            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={handlePlaceOrder}
            >
              <Text style={styles.checkoutText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  clearRow: { alignItems: "flex-end", padding: 16 },
  clearText: { color: COLORS.error, fontWeight: "700" },
  card: {
    backgroundColor: COLORS.card,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    padding: 16,
  },
  row: { flexDirection: "row" },
  title: { fontSize: 16, fontWeight: "700" },
  brand: { fontSize: 12, color: COLORS.muted },
  price: { fontSize: 16, fontWeight: "700", marginTop: 10 },
  subtotal: { fontSize: 12, color: COLORS.muted },
  right: { alignItems: "center" },
  qtyBox: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    alignItems: "center",
    paddingHorizontal: 10,
  },
  qtyText: { color: "#fff", fontSize: 18, paddingHorizontal: 6 },
  qtyValue: { color: "#fff", fontWeight: "700", marginHorizontal: 6 },
  removeText: {
    color: COLORS.error,
    fontWeight: "700",
    marginTop: 8,
  },
  checkoutBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  count: { color: "#e0e7ff" },
  total: { color: "#fff", fontSize: 18, fontWeight: "700" },
  checkoutBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 10,
  },
  checkoutText: { color: COLORS.primary, fontWeight: "700" },
});

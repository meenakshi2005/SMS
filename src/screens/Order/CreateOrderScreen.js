import React, { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "../../components/CustomHeader";
import {
  createProductFilter,
  addItemToCart,
} from "../../api/product.api";

/* ================= COLORS ================= */
const COLORS = {
  primary: "#625fad",
  background: "#f8fafc",
  card: "#ffffff",
  border: "#e5e7eb",
  text: "#111827",
  muted: "#6b7280",
  success: "#16a34a",
};

export default function CreateOrderScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");

  const [addedItems, setAddedItems] = useState({});
  const [cartCount, setCartCount] = useState(0);

  /* ================= EFFECT ================= */
  useEffect(() => {
    handleSearch();
  }, []);

  /* ================= API ================= */
  const handleSearch = async () => {
    try {
      setLoading(true);

      // ❌ NO search text sent to backend
      const res = await createProductFilter({
        page: 1,
        limit: 100,
      });

      setProducts(res?.data || []);
    } catch (error) {
      console.error("Search error:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FRONTEND SEARCH ================= */
  const filteredProducts = useMemo(() => {
    if (!searchText.trim()) return products;

    const text = searchText.toLowerCase();

    return products.filter((item) =>
      item?.callNameOfProduct?.toLowerCase().includes(text) ||
      item?.productName?.toLowerCase().includes(text) ||
      item?.brandName?.toLowerCase().includes(text)
    );
  }, [products, searchText]);

  const getVariantId = (item) =>
    item?.variantId ||
    item?.productVariantId ||
    item?.variant?.id ||
    item?.variants?.[0]?.id ||
    null;

  const handleAdd = async (item) => {
    const variantId = getVariantId(item);
    if (!variantId || addedItems[variantId]) return;

    try {
      await addItemToCart([{ variantId, qty: 1 }]);
      setAddedItems((p) => ({ ...p, [variantId]: true }));
      setCartCount((c) => c + 1);
    } catch (error) {
      console.error("Add to cart failed:", error);
    }
  };

  /* ================= UI ================= */
  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        title="Create Order"
        navigation={navigation}
        showCart
        cartCount={cartCount}
      />

      <ScrollView>
        {/* SEARCH */}
        <View style={styles.card}>
          <Text style={styles.title}>Search Products</Text>

          <View style={styles.searchRow}>
            <Ionicons name="search-outline" size={18} color={COLORS.muted} />
            <TextInput
              style={styles.input}
              placeholder="Search (brand, product, call name)"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color={COLORS.primary} />
            <Text style={styles.loadingText}>Searching...</Text>
          </View>
        )}

        {!loading && filteredProducts.length === 0 && (
          <Text style={styles.emptyText}>No products found</Text>
        )}

        {filteredProducts.map((item, index) => {
          const variantId = getVariantId(item);
          const isAdded = addedItems[variantId];

          return (
            <View key={index} style={styles.productCard}>
              <Text style={styles.productTitle}>
                {item.callNameOfProduct || item.productName}
              </Text>
              <Text style={styles.row}>Product: {item.productName}</Text>
              <Text style={styles.row}>Brand: {item.brandName}</Text>
              <Text style={styles.row}>Material: {item.materialTypeName}</Text>
              <Text style={styles.row}>Color: {item.colorName}</Text>
              <Text style={styles.row}>Size: {item.size}</Text>

              <Text style={styles.rate}>₹{item.rate}</Text>

              <View style={styles.footerRow}>
                <Text
                  style={[
                    styles.stock,
                    item.stockStatus === "IN_STOCK"
                      ? styles.inStock
                      : styles.outStock,
                  ]}
                >
                  {item.stockStatus}
                </Text>

                {item.stockStatus === "IN_STOCK" && (
                  <TouchableOpacity
                    disabled={isAdded}
                    style={[
                      styles.addBtn,
                      isAdded && styles.addedBtn,
                    ]}
                    onPress={() => handleAdd(item)}
                  >
                    <Text style={styles.addBtnText}>
                      {isAdded ? "Added" : "Add"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  card: { margin: 16, padding: 16, borderRadius: 14, backgroundColor: COLORS.card },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    borderColor: COLORS.border,
  },
  input: { flex: 1, height: 44 },
  loadingContainer: { flexDirection: "row", justifyContent: "center", marginTop: 20, gap: 10 },
  loadingText: { color: COLORS.muted },
  emptyText: { textAlign: "center", marginTop: 30, color: COLORS.muted },
  productCard: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  productTitle: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  row: { fontSize: 13, color: COLORS.muted },
  rate: { marginTop: 6, fontWeight: "700" },
  footerRow: { marginTop: 14, flexDirection: "row", justifyContent: "space-between" },
  stock: { fontWeight: "700" },
  inStock: { color: "green" },
  outStock: { color: "red" },
  addBtn: { paddingHorizontal: 22, paddingVertical: 10, borderRadius: 22, backgroundColor: COLORS.primary },
  addedBtn: { backgroundColor: COLORS.success },
  addBtnText: { color: "#fff", fontWeight: "700" },
});


import { SafeAreaView } from "react-native-safe-area-context";



import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ProductCard from "../../components/ProductCard";
import { products } from "../../constants/data";


const { width } = Dimensions.get("window");

const categories = [
  { id: 0, name: "All", icon: "grid-outline" },
  { id: 1, name: "Phones", icon: "phone-portrait-outline" },
  { id: 2, name: "Consoles", icon: "game-controller-outline" },
  { id: 3, name: "Laptops", icon: "laptop-outline" },
  { id: 4, name: "Cameras", icon: "camera-outline" },
  { id: 5, name: "Audio", icon: "headset-outline" },
];

const deals = [
  {
    id: 1,
    title: "Create Order",
    // subtitle: "Up to 50% OFF",
    gradient: ["#FF6B6B", "#FF8E53"],
  },
  {
    id: 2,
    title: "Existing Order",
    // subtitle: "Extra 20% OFF",
    gradient: ["#4E54C8", "#8F94FB"],
  },
];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState(new Set());
  const [cartCount, setCartCount] = useState(2);
  const [timer, setTimer] = useState(3600); // 1 hour flash sale countdown

  /* ---------------- Flash Sale Countdown ---------------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const productName = item.name || item.title || "";
      const matchSearch = productName
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory ||
        !item.category;
      return matchSearch && matchCategory;
    });
  }, [search, selectedCategory]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const updated = new Set(prev);
      updated.has(id) ? updated.delete(id) : updated.add(id);
      return updated;
    });
  };

  return (
    
 
 <SafeAreaView style={{ flex: 1 }}>
    <View style={styles.topHeader}>
        <View style={styles.leftHeader}>
          {/* <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="menu" size={28} color="#333" />
          </TouchableOpacity> */}
          <View style={styles.addressBox}>
            <Ionicons name="location-outline" size={20} color="#625fad" />
            <View>
              <Text style={styles.deliverText}>Deliver to</Text>
              <Text style={styles.addressText}>London, UK</Text>
            </View>
          </View>
        </View>
        <View style={styles.rightHeader}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={26} color="#333" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
          {/* <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => navigation.navigate("Cart")}
          >
            <Ionicons name="cart-outline" size={26} color="#333" />
            {cartCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity> */}
        </View>
      </View>
 <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search products, brands..."
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ---------- Top Header ---------- */}
  
      {/* ---------- Search ---------- */}
      {/* <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search products, brands..."
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View> */}

      {/* ---------- Special Deals Banners ---------- */}
      {/* <FlatList
        data={deals}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.dealsContainer}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.dealCard, { backgroundColor: item.gradient[0] }]}
            activeOpacity={0.9}
          >
            <View style={styles.dealContent}>
              <Text style={styles.dealTitle}>{item.title}</Text>
              <Text style={styles.dealSubtitle}>{item.subtitle}</Text>
              <TouchableOpacity style={styles.shopNowButton}>
                <Text style={styles.shopNowText}>Shop Now</Text>
                <Ionicons name="arrow-forward" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
            <View style={styles.dealIconContainer}>
              <Ionicons name="gift-outline" size={60} color="rgba(255,255,255,0.3)" />
            </View>
          </TouchableOpacity>
        )}
      /> */}

      {/* ---------- Categories ---------- */}
      {/* <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              selectedCategory === item.name && styles.categoryActive,
            ]}
            onPress={() => setSelectedCategory(item.name)}
            activeOpacity={0.8}
          >
            <View style={[
              styles.categoryIconContainer,
              selectedCategory === item.name && styles.categoryIconActive
            ]}>
              <Ionicons
                name={item.icon}
                size={24}
                color={selectedCategory === item.name ? "#f6f1f1" : "#625fad"}
              />
            </View>
            <Text
              style={[
                styles.categoryText,
                selectedCategory === item.name && styles.categoryTextActive,
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      /> */}

      {/* ---------- Flash Sale ---------- */}
      {/* <View style={styles.flashSaleHeader}>
        <View style={styles.flashSaleLeft}>
          <Ionicons name="flash" size={24} color="#FF3D00" />
          <Text style={styles.flashSaleTitle}>Flash Sale</Text>
          <View style={styles.timerBox}>
            <Ionicons name="time-outline" size={16} color="#FF3D00" />
            <Text style={styles.timer}>{formatTime(timer)}</Text>
          </View>
        </View>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View> */}

      {/* ---------- Flash Sale Products ---------- */}
      {/* <FlatList
        data={filteredProducts.slice(0, 4)}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 12 }}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            isWishlisted={wishlist.has(item.id)}
            onWishlistPress={() => toggleWishlist(item.id)}
            onAddToCart={() => setCartCount((c) => c + 1)}
            onPress={() =>
              navigation.navigate("ProductDetail", { product: item })
            }
            style={{ marginRight: 12 }}
          />
        )}
      /> */}

      {/* ---------- Best Selling ---------- */}
      {/* <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Best Selling</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={filteredProducts.slice(4, 8)}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 12 }}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            isWishlisted={wishlist.has(item.id)}
            onWishlistPress={() => toggleWishlist(item.id)}
            onAddToCart={() => setCartCount((c) => c + 1)}
            onPress={() =>
              navigation.navigate("ProductDetail", { product: item })
            }
            style={{ marginRight: 12 }}
          />
        )}
      /> */}

      {/* ---------- Recommended For You ---------- */}
      {/* <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recommended For You</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.gridContainer}>
        {filteredProducts.slice(0, 6).map((item) => (
          <View key={item.id} style={styles.gridItem}>
            <ProductCard
              item={item}
              isWishlisted={wishlist.has(item.id)}
              onWishlistPress={() => toggleWishlist(item.id)}
              onAddToCart={() => setCartCount((c) => c + 1)}
              onPress={() =>
                navigation.navigate("ProductDetail", { product: item })
              }
            />
          </View>
        ))}
      </View> */}



 <FlatList
        data={deals}
        // horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.dealsContainer}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.dealCard, { backgroundColor: item.gradient[0] }]}
            activeOpacity={0.9}
          >
            <View style={styles.dealContent}>
              <Text style={styles.dealTitle}>{item.title}</Text>
              <Text style={styles.dealSubtitle}>{item.subtitle}</Text>
              <TouchableOpacity style={styles.shopNowButton}>
                <Text style={styles.shopNowText}>Order Now</Text>
                
                <Ionicons name="arrow-forward" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
            <View style={styles.dealIconContainer}>
              <Ionicons name="gift-outline" size={60} color="rgba(255,255,255,0.3)" />
            </View>
          </TouchableOpacity>
        )}
      />



      {/* Bottom Spacing */}
      <View style={{ height: 30 }} />
    </ScrollView>
     </SafeAreaView>
     
  );
}

/* -------------------- Styles -------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 12,
    backgroundColor: "#fff",
  },

  leftHeader: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  menuButton: {
    marginRight: 12,
  },

  addressBox: {
    flexDirection: "row",
    alignItems: "center",
  },

  deliverText: {
    fontSize: 12,
    color: "#888",
    marginLeft: 6,
  },

  addressText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  rightHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconButton: {
    position: "relative",
    padding: 4,
  },

  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#00a6ff",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: "#fff",
    marginBottom: 4,
  },

  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
  },

  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: "#625fad",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  dealsContainer: {
    paddingHorizontal: 15,
    paddingVertical: 16,
    alignItems:"center",
    gap: 12,
  },

  dealCard: {
    width: width - 100,
    height: 140,
    borderRadius: 16,
    marginRight: 12,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  dealContent: {
    flex: 1,
    justifyContent: "space-between",
  },

  dealTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
  },

  dealSubtitle: {
    fontSize: 16,
    color: "#fff",
    opacity: 0.9,
  },

  shopNowButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
    gap: 6,
  },

  shopNowText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  dealIconContainer: {
    justifyContent: "center",
    alignItems: "center",
  },

  // sectionHeader: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  //   marginHorizontal: 15,
  //   marginTop: 20,
  //   marginBottom: 12,
  // },

  // sectionTitle: {
  //   fontSize: 18,
  //   fontWeight: "700",
  //   color: "#333",
  // },

  // seeAllText: {
  //   fontSize: 14,
  //   color: "#625fad",
  //   fontWeight: "600",
  // },

  // categoryList: {
  //   paddingHorizontal: 15,
  //   paddingVertical: 8,
  // },

  // categoryChip: {
  //   alignItems: "center",
  //   marginRight: 16,
  // },

  // categoryIconContainer: {
  //   width: 64,
  //   height: 64,
  //   backgroundColor: "#E8F5E9",
  //   borderRadius: 32,
  //   justifyContent: "center",
  //   alignItems: "center",
  //   marginBottom: 8,
  // },

  // categoryIconActive: {
  //   backgroundColor: "#625fad",
    
  // },

  // categoryActive: {
  //   transform: [{ scale: 1.05 }],
  // },

  // categoryText: {
  //   fontSize: 13,
  //   color: "#555",
  //   fontWeight: "500",
  // },

  // categoryTextActive: {
  //   color: "#625fad",
  //   fontWeight: "700",
  // },

  // flashSaleHeader: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   alignItems: "center",
  //   marginHorizontal: 15,
  //   marginTop: 24,
  //   marginBottom: 12,
  //   backgroundColor: "#FFF3E0",
  //   padding: 12,
  //   borderRadius: 12,
  // },

  // flashSaleLeft: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   gap: 8,
  // },

  // flashSaleTitle: {
  //   fontSize: 18,
  //   fontWeight: "700",
  //   color: "#333",
  // },

  // timerBox: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   backgroundColor: "#fff",
  //   paddingHorizontal: 10,
  //   paddingVertical: 4,
  //   borderRadius: 6,
  //   gap: 4,
  // },

  // timer: {
  //   fontSize: 14,
  //   fontWeight: "700",
  //   color: "#FF3D00",
  // },

  // gridContainer: {
  //   flexDirection: "row",
  //   flexWrap: "wrap",
  //   paddingHorizontal: 8,
  //   marginTop: 8,
  // },

  // gridItem: {
  //   width: "50%",
  //   padding: 7,
  // },
});
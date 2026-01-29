import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../../store/cartStore";

const PRIMARY = "#625fad";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    navigation.navigate("Cart");
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image Section */}
        <View style={styles.imageWrapper}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <View style={styles.imageOverlay} />
        </View>

        {/* Content Card */}
        <View style={styles.contentCard}>
          {/* Title Section */}
          <Text style={styles.title}>{product.name}</Text>

          {/* Rating & Price Row */}
          <View style={styles.metaRow}>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color="#FFA500" />
              <Text style={styles.ratingText}>{product.rating || 4.8}</Text>
              <Text style={styles.reviewCount}>
                ({product.reviews || 117})
              </Text>
            </View>
            <Text style={styles.price}>₹{product.price}</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description Section */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>ABOUT THIS PRODUCT</Text>
            <Text style={styles.description}>
              {product.description || "High quality product with premium finish."}
            </Text>
          </View>

          {/* Delivery Info Card */}
          <View style={styles.deliveryCard}>
            <Ionicons name="cube-outline" size={20} color={PRIMARY} />
            <Text style={styles.deliveryText}>Free delivery by 26 October</Text>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Button */}
     <View style={styles.bottomBar}>
  {/* Add to Cart Button */}
  <TouchableOpacity
    style={styles.addButton}
    activeOpacity={0.7}
    onPress={handleAddToCart}
  >
    <Ionicons name="cart-outline" size={20} color="#fff" />
    <Text style={styles.buttonText}>Add to Cart</Text>
  </TouchableOpacity>

  {/* Buy Now Button */}
  <TouchableOpacity
    style={styles.buyButton}
    activeOpacity={0.7}
    onPress={() => {
      addToCart(product); // optionally add to cart
      navigation.navigate("Checkout", { product }); // navigate to checkout
    }}
  >
    <Text style={styles.buyButtonText}>Buy Now</Text>
  </TouchableOpacity>
</View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  imageWrapper: {
    position: "relative",
    backgroundColor: "#fff",
    paddingTop: 20,
  },
  image: {
    width: "100%",
    height: 340,
    resizeMode: "contain",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 30,
    backgroundColor: "rgba(250, 250, 250, 0.8)",
  },
  contentCard: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 100,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1F2937",
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9F0",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
  },
  reviewCount: {
    marginLeft: 4,
    fontSize: 13,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  price: {
    fontSize: 28,
    fontWeight: "800",
    color: PRIMARY,
    letterSpacing: -0.5,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9CA3AF",
    letterSpacing: 1,
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#4B5563",
    fontWeight: "400",
  },
  deliveryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eaeaf8",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1F2EE",
  },
  deliveryText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
    marginLeft: 12,
  },
  bottomBar: {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: "#fff",
  paddingHorizontal: 20,
  paddingTop: 12,
  paddingBottom: 28,
  borderTopWidth: 1,
  borderTopColor: "#E5E7EB",
  shadowColor: "#000",
  shadowOffset: { width: 0, height: -2 },
  shadowOpacity: 0.05,
  shadowRadius: 8,
  elevation: 5,
  flexDirection: "row",
  justifyContent: "space-between",
  gap: 12, // spacing between buttons
},
addButton: {
  flex: 1,
  backgroundColor: PRIMARY,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  paddingVertical: 16,
  borderRadius: 16,
  shadowColor: PRIMARY,
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 4,
},
buttonText: {
  fontSize: 17,
  fontWeight: "700",
  color: "#fff",
  marginLeft: 8,
  letterSpacing: 0.3,
},
buyButton: {
  flex: 1,
  backgroundColor: "#FF6B6B", // red for urgency
  alignItems: "center",
  justifyContent: "center",
  paddingVertical: 16,
  borderRadius: 16,
  shadowColor: "#FF6B6B",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 4,
},
buyButtonText: {
  fontSize: 17,
  fontWeight: "700",
  color: "#fff",
  letterSpacing: 0.3,
}
});
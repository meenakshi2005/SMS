import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import HomeHeader from "../../components/HomeHeader";

/* ================= DEALS ================= */

const DEALS = [
  {
    id: 1,
    title: "Create Order",
    subtitle: "Place a new order",
    bg: "#625fad",
    icon: "add-shopping-cart",
    screen: "CreateOrder",
  },
  {
    id: 2,
    title: "Order List",
    subtitle: "View existing orders",
    bg: "#625fad",
    icon: "format-list-bulleted",
    screen: "ExistingOrder",
  },
];

export default function HomeScreen({ navigation }) {
  const [notificationCount] = useState(3);
  const [filteredDeals, setFilteredDeals] = useState(DEALS);

  /* ✅ SEARCH HANDLER */
  const handleSearch = (text) => {
    if (!text) {
      setFilteredDeals(DEALS);
      return;
    }

    const result = DEALS.filter(
      (item) =>
        item.title.toLowerCase().includes(text.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredDeals(result);
  };

  const renderDeal = ({ item }) => (
    <TouchableOpacity
      style={styles.dealCard}
      onPress={() => navigation.navigate(item.screen)}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: item.bg + "20" },
        ]}
      >
        <MaterialIcons name={item.icon} size={28} color={item.bg} />
      </View>

      <View style={styles.dealTextContainer}>
        <Text style={styles.dealTitle}>{item.title}</Text>
        <Text style={styles.dealSubtitle}>{item.subtitle}</Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color="#94A3B8" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      {/* ✅ HEADER WITH SEARCH */}
      <HomeHeader
        navigation={navigation}
        notificationCount={notificationCount}
        onSearch={handleSearch} // ✅ CONNECTED
      />

      {/* DEAL LIST */}
      <FlatList
        data={filteredDeals}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderDeal}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 8 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  dealCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
  },

  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
  },

  dealTextContainer: {
    flex: 1,
    marginLeft: 14,
  },

  dealTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222c37",
  },

  dealSubtitle: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 2,
  },
});

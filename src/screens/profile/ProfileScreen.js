import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const PRIMARY = "#625fad";

export default function ProfileScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar:
      "https://ui-avatars.com/api/?name=John+Doe&size=200&background=625fad&color=fff",
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          navigation.reset({
            index: 0,
            routes: [{ name: "LoginScreen" }], // 🔥 Your Login screen name
          });
        },
      },
    ]);
  };

  /* ================= MENU ITEM ================= */
  const MenuItem = ({
    icon,
    title,
    onPress,
    showSwitch,
    switchValue,
    onSwitchChange,
  }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      disabled={showSwitch}
      activeOpacity={0.7}
    >
      <View style={styles.menuLeft}>
        <View style={styles.iconBox}>
          <Ionicons name={icon} size={22} color={PRIMARY} />
        </View>
        <Text style={styles.menuText}>{title}</Text>
      </View>

      {showSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: "#E5E7EB", true: PRIMARY }}
          thumbColor="#fff"
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        {[
          { label: "Orders", value: 24 },
          { label: "Wishlist", value: 12 },
          { label: "Rewards", value: 340 },
        ].map((item, index) => (
          <View key={index} style={styles.statCard}>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* Account */}
      <Section title="Account">
        <MenuItem
          icon="person-outline"
          title="Edit Profile"
          onPress={() => navigation.navigate("EditProfile")}
        />
        <MenuItem
          icon="location-outline"
          title="My Addresses"
          onPress={() => navigation.navigate("Addresses")}
        />
        <MenuItem
          icon="receipt-outline"
          title="Order History"
          onPress={() => navigation.navigate("Orders")}
        />
      </Section>

      {/* Preferences */}
      <Section title="Preferences">
        <MenuItem
          icon="notifications-outline"
          title="Notifications"
          showSwitch
          switchValue={notifications}
          onSwitchChange={setNotifications}
        />
        <MenuItem
          icon="moon-outline"
          title="Dark Mode"
          showSwitch
          switchValue={darkMode}
          onSwitchChange={setDarkMode}
        />
      </Section>

      {/* Support */}
      <Section title="Support">
        <MenuItem
          icon="help-circle-outline"
          title="Help Center"
          onPress={() => navigation.navigate("Help")}
        />
        <MenuItem
          icon="information-circle-outline"
          title="About App"
          onPress={() => navigation.navigate("About")}
        />
      </Section>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#EF4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

/* ================= SECTION ================= */
const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  header: {
    backgroundColor: PRIMARY,
    paddingVertical: 40,
    alignItems: "center",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#fff",
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginTop: 10,
  },
  email: {
    fontSize: 14,
    color: "#E0F2F1",
    marginTop: 4,
  },

  stats: {
    flexDirection: "row",
    margin: 16,
    marginTop: -20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    marginHorizontal: 6,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    elevation: 3,
    shadowColor: PRIMARY,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },

  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    marginLeft: 20,
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "600",
    color: PRIMARY,
  },

  menuItem: {
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${PRIMARY}20`,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  menuText: {
    fontSize: 16,
    color: "#111827",
  },

  logoutBtn: {
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FECACA",
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#EF4444",
  },
});

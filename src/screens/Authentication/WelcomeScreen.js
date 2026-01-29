import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
} from "react-native";

const PRIMARY = "#625fad";
const BG = "#eaeaf8";

export default function WelcomeScreen({ navigation }) {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        {/* Logo */}
        <View style={styles.logoWrapper}>
  <Image
    source={require("../../../assets/logo.png")}
    style={styles.logo}
  />
</View>


        {/* Text */}
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>Sample text here</Text>

        {/* Register Button */}
        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>

        {/* Login */}
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginText}>
            Already have an account?{" "}
            <Text style={styles.loginBold}>LOGIN</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

logoWrapper: {
  width: 110,
  height: 110,
  borderRadius: 60,
  backgroundColor: "#ffffff",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: 22,
  elevation: 4,
  overflow: "hidden",   // 🔥 REQUIRED for circle crop
},

logo: {
  width: "100%",        // 🔥 fill container
  height: "100%",       // 🔥 fill container
  resizeMode: "cover",  // 🔥 cover entire circle
},


  logo: {
    width: 160,
    height: 160,
    resizeMode: "contain",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: PRIMARY,
  },

  subtitle: {
    fontSize: 14,
    color: "#6b6b6b",
    marginTop: 6,
    marginBottom: 32,
  },

  registerBtn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 30,
    backgroundColor: PRIMARY,
    alignItems: "center",
    marginBottom: 16,
  },

  registerText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },

  loginText: {
    fontSize: 13,
    color: "#555",
  },

  loginBold: {
    color: PRIMARY,
    fontWeight: "700",
  },
});

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { loginApi } from "../../api/auth.api";
import AsyncStorage from "@react-native-async-storage/async-storage";
// import AsyncStorage from "@react-native-async-storage/async-storage";

const PRIMARY = "#625fad";
const BG = "#eaeaf8";

export default function LoginScreen({ navigation }) {
  const [mobile, setMobile] = useState("9910621920");
  const [password, setPassword] = useState("Test@123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  /* ================= LOGIN ================= */
  const handleLogin = async () => {
    if (!mobile || !password) {
      Alert.alert("Error", "Please enter mobile number and password");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        mobile,
        password,
      };

      const res = await loginApi(payload);

      const { token, fullName } = res.data;

      // OPTIONAL: Store token
      await AsyncStorage.setItem("token", token);

      // Alert.alert("Success", `Welcome ${fullName}`);
      navigation.replace("Main");
    } catch (error) {
      Alert.alert(
        "Login Failed",
        error?.response?.data?.message || "Invalid mobile or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to your account</Text>
      </View>

      {/* ===== CARD ===== */}
      <View style={styles.card}>
        {/* Mobile */}
        <View
          style={[
            styles.inputWrapper,
            focused === "mobile" && styles.inputFocused,
          ]}
        >
          <Ionicons name="call-outline" size={20} color={PRIMARY} />
          <TextInput
            placeholder="Mobile Number"
            style={styles.input}
            value={mobile}
            onChangeText={setMobile}
            keyboardType="phone-pad"
            maxLength={10}
            onFocus={() => setFocused("mobile")}
            onBlur={() => setFocused(null)}
          />
        </View>

        {/* Password */}
        <View
          style={[
            styles.inputWrapper,
            focused === "password" && styles.inputFocused,
          ]}
        >
          <Ionicons name="lock-closed-outline" size={20} color={PRIMARY} />

          <TextInput
            placeholder="Password"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            onFocus={() => setFocused("password")}
            onBlur={() => setFocused(null)}
          />

          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            disabled={!password}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color={password ? "#777" : "#ccc"}
            />
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotBtn}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.loginBtn, loading && { opacity: 0.7 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.loginText}>
            {loading ? "Signing In..." : "Login"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ===== FOOTER ===== */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>New here? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.register}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  header: {
    paddingTop: 90,
    paddingBottom: 40,
    alignItems: "center",
    backgroundColor: PRIMARY,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 20,
  },

  subtitle: {
    color: "rgba(255,255,255,0.85)",
    marginTop: -8,
    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 24,
    marginTop: -20,
    borderRadius: 24,
    padding: 24,
    elevation: 6,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
     backgroundColor: BG,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 56,
    marginBottom: 18,
    borderWidth: 1.5,
    borderColor: "transparent",
  },

  inputFocused: {
    borderColor: PRIMARY,
    backgroundColor: "#fff",
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#333",
  },

  forgotBtn: {
    alignSelf: "flex-end",
    marginBottom: 24,
  },

  forgotText: {
    color: PRIMARY,
    fontWeight: "600",
  },

  loginBtn: {
    backgroundColor: PRIMARY,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  loginText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.4,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
  },

  footerText: {
    color: "#666",
  },

  register: {
    color: PRIMARY,
    fontWeight: "700",
  },
});

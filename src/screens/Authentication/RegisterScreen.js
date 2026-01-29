import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  Eye,
  EyeOff,
  CreditCard,
  Banknote,
} from "lucide-react-native";
import { registerApi } from "../../api";

/* ================= COLORS ================= */
const PRIMARY = "#625fad";
const LIGHT = "#eaeaf8";

export default function CreateAccountScreen({ navigation }) {
 const [form, setForm] = useState({
  firstName: "",
  lastName: "",
  emailId: "",
  mobile: "",
  password: "",
  preferredLanguage: "",

  gstNumber: "",   // ✅ valid GST
  panNumber: "",        // ✅ valid PAN
  billingAddress: "",
  shippingAddress: "",

  bankName: "",
  accountNumber: "",
  ifscCode: "",
  accountHolderName: "",
});


  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* ================= HELPERS ================= */

  const handleChange = (key, value) =>
    setForm({ ...form, [key]: value });

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPassword = (password) =>
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);

  const isValidPAN = (pan) =>
    /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan);

  const isValidGST = (gst) =>
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gst);

  /* ================= REGISTER ================= */

  const handleRegister = async () => {
    const {
      firstName,
      lastName,
      emailId,
      mobile,
      password,
      gstNumber,
      panNumber,
      billingAddress,
      shippingAddress,
      bankName,
      accountNumber,
      ifscCode,
      accountHolderName,
    } = form;

    if (
      !firstName ||
      !lastName ||
      !emailId ||
      !mobile ||
      !password ||
      !gstNumber ||
      !panNumber ||
      !billingAddress ||
      !shippingAddress ||
      !bankName ||
      !accountNumber ||
      !ifscCode ||
      !accountHolderName
    ) {
      return Alert.alert("Error", "All fields are required");
    }

    if (!isValidEmail(emailId)) {
      return Alert.alert("Error", "Invalid email format");
    }

    if (mobile.length !== 10) {
      return Alert.alert("Error", "Mobile number must be 10 digits");
    }

    if (!isValidPassword(password)) {
      return Alert.alert(
        "Error",
        "Password must include upper, lower, number & special character"
      );
    }

    if (!isValidPAN(panNumber.trim())) {
      return Alert.alert("Error", "Invalid PAN number");
    }

    if (!isValidGST(gstNumber.trim())) {
      return Alert.alert("Error", "Invalid GST number");
    }

    try {
      setLoading(true);

      /* ✅ CLEAN + VALID BACKEND PAYLOAD */
      const payload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        mobile: mobile.trim(),
        emailId: emailId.trim(),
        preferredLanguage: "en",
        password,

        gstNumber: gstNumber.trim(),
        panNumber: panNumber.trim(),

        billingAddress: billingAddress.trim(),
        shippingAddress: shippingAddress.trim(),

        bankName: bankName.trim(),
        accountNumber: accountNumber.trim(),
        ifscCode: ifscCode.trim(),
        accountHolderName: accountHolderName.trim(),
      };

      console.log("REGISTER PAYLOAD:", payload);

      await registerApi(payload);

      Alert.alert("Success", "Account created successfully");
      navigation.replace("Login");
    } catch (error) {
      console.log("REGISTER ERROR:", error?.response?.data || error);
      Alert.alert(
        "Registration Failed",
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI HELP ================= */

  const renderInput = (icon, placeholder, key, props = {}) => (
    <View style={styles.inputBox}>
      {icon}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={form[key]}
        onChangeText={(v) => handleChange(key, v)}
        {...props}
      />
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Account</Text>

        <View style={styles.card}>
          {renderInput(<User size={20} color={PRIMARY} />, "First Name", "firstName")}
          {renderInput(<User size={20} color={PRIMARY} />, "Last Name", "lastName")}
          {renderInput(<Mail size={20} color={PRIMARY} />, "Email", "emailId")}
          {renderInput(
            <Phone size={20} color={PRIMARY} />,
            "Mobile",
            "mobile",
            { keyboardType: "phone-pad", maxLength: 10 }
          )}

          {renderInput(<CreditCard size={20} color={PRIMARY} />, "GST Number", "gstNumber")}
          {renderInput(<CreditCard size={20} color={PRIMARY} />, "PAN Number", "panNumber")}

          {renderInput(<MapPin size={20} color={PRIMARY} />, "Billing Address", "billingAddress")}
          {renderInput(<MapPin size={20} color={PRIMARY} />, "Shipping Address", "shippingAddress")}

          {renderInput(<Banknote size={20} color={PRIMARY} />, "Bank Name", "bankName")}
          {renderInput(<Banknote size={20} color={PRIMARY} />, "Account Number", "accountNumber")}
          {renderInput(<Banknote size={20} color={PRIMARY} />, "IFSC Code", "ifscCode")}
          {renderInput(<User size={20} color={PRIMARY} />, "Account Holder Name", "accountHolderName")}

          {/* PASSWORD */}
          <View style={styles.inputBox}>
            <Lock size={20} color={PRIMARY} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={form.password}
              onChangeText={(v) => handleChange("password", v)}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.6 }]}
            onPress={handleRegister}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Creating..." : "Create Account"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: LIGHT, padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: PRIMARY,
    textAlign: "center",
    marginBottom: 10,
  },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 20 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: LIGHT,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
    marginBottom: 12,
  },
  input: { flex: 1, marginLeft: 8 },
  button: {
    backgroundColor: PRIMARY,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});

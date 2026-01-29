import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabNavigator from "./TabNavigator";

import WelcomeScreen from "../screens/Authentication/WelcomeScreen";
import LoginScreen from "../screens/Authentication/LoginScreen";
import RegisterScreen from "../screens/Authentication/RegisterScreen";
import CreateOrderScreen from "../screens/Order/CreateOrderScreen";
import ExistingOrderScreen from "../screens/Order/ExistingOrder";
import ProductDetailScreen from "../screens/ProductDetail/ProductDetailScreen";
import PaymentScreen from "../screens/Payment/PaymentScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{ headerShown: false }}
    >
      {/* Auth */}
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />

      {/* Main App */}
      <Stack.Screen name="Main" component={TabNavigator} />

      {/* Orders */}
      <Stack.Screen name="CreateOrder" component={CreateOrderScreen} />
      <Stack.Screen name="ExistingOrder" component={ExistingOrderScreen} />

      {/* Payment */}
      <Stack.Screen
        name="Checkout"
        component={PaymentScreen}
        options={{ title: "Checkout" }}
      />
      {/* <Stack.Screen
  name="Payment"
  component={PaymentScreen}
  options={{ title: "Checkout" }}
/> */}

      {/* Product Detail */}
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ headerShown: true, title: "Product Detail" }}
      />
    </Stack.Navigator>
  );
}

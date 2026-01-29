import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "../../components/CustomHeader";
import { createOrder, clearCart } from "../../api/product.api";

/* ================= COLORS ================= */
const COLORS = {
  primary: "#625fad",
  background: "#e8edff",
  card: "#ffffff",
  border: "#e5e7eb",
  muted: "#6b7280",
  successBg: "#e8f5e9",
};

export default function PaymentScreen({ route, navigation }) {
  const cartItems = route?.params?.orderItems || [];

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [placing, setPlacing] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);

  /* ================= NORMALIZE CART ================= */
  const items = useMemo(() => {
    return cartItems.map((item) => ({
      variantId: Number(item.id),
      name: item.callNameOfProduct,
      subtitle: item.brandName,
      meta: `${item.size} | ${item.colorName}`,
      rate: Number(item.rate || 0),
      discount: Number(item.discount || 0),
      qty: Number(item.qty || 1),
    }));
  }, [cartItems]);

  const validItems = items.filter(
    (i) => i.variantId && i.rate > 0 && i.qty > 0
  );

  /* ================= BILL ================= */
  const itemsTotal = validItems.reduce(
    (sum, i) => sum + i.rate * i.qty - i.discount,
    0
  );

  const DELIVERY = 30;
  const HANDLING = 5;
  const grandTotal = itemsTotal + DELIVERY + HANDLING;

  /* ================= PLACE ORDER ================= */
  const handlePlaceOrder = async () => {
    if (validItems.length === 0) {
      Alert.alert("Invalid Cart", "No valid items found");
      return;
    }

    const payload = {
      orderStatus: "PLACED",
      paymentMode: paymentMethod,
      paymentStatus: "PENDING",
      preferredLanguage: "en",
      items: validItems.map((i) => ({
        variantId: i.variantId,
        rate: i.rate,
        discount: i.discount,
      })),
      rawData: {
        source: "mobile_app",
      },
    };

    try {
      setPlacing(true);
      console.log("ORDER PAYLOAD:", payload);

      await createOrder(payload);
      await clearCart();

      Alert.alert("Order Placed", "Your order has been placed successfully");

      navigation.reset({
        index: 0,
        routes: [{ name: "Main" }],
      });
    } catch (error) {
      console.log("ORDER ERROR:", error?.response?.data || error);
      Alert.alert("Order Failed", "Please try again");
    } finally {
      setPlacing(false);
    }
  };

  /* ================= UI ================= */
  return (
    <SafeAreaView style={styles.safe}>
      <CustomHeader title="Payment" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* ITEMS */}
        <View style={styles.card}>
          {validItems.map((item, idx) => (
            <View key={idx} style={styles.itemRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemSub}>{item.subtitle}</Text>
                <Text style={styles.itemMeta}>{item.meta}</Text>
              </View>

              <View style={styles.itemRight}>
                <Text style={styles.qty}>Qty {item.qty}</Text>
                <Text style={styles.price}>₹{item.rate}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* BILL */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Bill Details</Text>
          <BillRow label="Items total" value={`₹${itemsTotal}`} />
          <BillRow label="Delivery" value={`₹${DELIVERY}`} />
          <BillRow label="Handling" value={`₹${HANDLING}`} />
          <View style={styles.divider} />
          <BillRow label="Grand Total" value={`₹${grandTotal}`} bold />
        </View>

        {/* PAYMENT METHOD */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          <PaymentOption
            label="Cash on Delivery"
            selected={paymentMethod === "COD"}
            onPress={() => setPaymentMethod("COD")}
          />
          <PaymentOption
            label="UPI"
            selected={paymentMethod === "UPI"}
            onPress={() => setPaymentMethod("UPI")}
          />
          <PaymentOption
            label="Card"
            selected={paymentMethod === "CARD"}
            onPress={() => setPaymentMethod("CARD")}
          />
        </View>
      </ScrollView>

      {/* PAY BUTTON */}
      <TouchableOpacity
        style={styles.payBtn}
        onPress={() => setShowInvoice(true)}
        disabled={placing}
      >
        <Text style={styles.payText}>Pay ₹{grandTotal}</Text>
      </TouchableOpacity>

      {/* ================= INVOICE MODAL ================= */}
      <Modal visible={showInvoice} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.invoiceCard}>
            <Text style={styles.invoiceTitle}>Invoice</Text>

            <ScrollView>
              {validItems.map((item, idx) => (
                <View key={idx} style={styles.invoiceRow}>
                  <View>
                    <Text style={styles.invoiceItem}>{item.name}</Text>
                    <Text style={styles.invoiceMeta}>
                      Qty {item.qty} × ₹{item.rate}
                    </Text>
                  </View>
                  <Text style={styles.invoicePrice}>
                    ₹{item.rate * item.qty - item.discount}
                  </Text>
                </View>
              ))}

              <View style={styles.divider} />
              <BillRow label="Items total" value={`₹${itemsTotal}`} />
              <BillRow label="Delivery" value={`₹${DELIVERY}`} />
              <BillRow label="Handling" value={`₹${HANDLING}`} />
              <View style={styles.divider} />
              <BillRow label="Grand Total" value={`₹${grandTotal}`} bold />
            </ScrollView>

            <View style={styles.invoiceActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowInvoice(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={() => {
                  setShowInvoice(false);
                  handlePlaceOrder();
                }}
              >
                <Text style={styles.confirmText}>
                  Confirm & Pay ₹{grandTotal}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* ================= COMPONENTS ================= */

const BillRow = ({ label, value, bold }) => (
  <View style={styles.billRow}>
    <Text style={[styles.billText, bold && styles.bold]}>{label}</Text>
    <Text style={[styles.billText, bold && styles.bold]}>{value}</Text>
  </View>
);

const PaymentOption = ({ label, selected, onPress }) => (
  <TouchableOpacity
    style={[
      styles.payOption,
      selected && { backgroundColor: COLORS.successBg },
    ]}
    onPress={onPress}
  >
    <Ionicons
      name={selected ? "radio-button-on" : "radio-button-off"}
      size={20}
      color={COLORS.primary}
    />
    <Text style={styles.payLabel}>{label}</Text>
  </TouchableOpacity>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 12, paddingBottom: 120 },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },

  sectionTitle: { fontSize: 15, fontWeight: "700", marginBottom: 10 },

  itemRow: { flexDirection: "row", marginBottom: 10 },
  itemTitle: { fontSize: 14, fontWeight: "700" },
  itemSub: { fontSize: 12, color: COLORS.muted },
  itemMeta: { fontSize: 12, color: COLORS.muted },

  itemRight: { alignItems: "flex-end" },
  qty: { fontSize: 12 },
  price: { fontSize: 14, fontWeight: "700" },

  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },

  billText: { fontSize: 14 },
  bold: { fontWeight: "700" },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },

  payOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },

  payLabel: { fontSize: 14, fontWeight: "600" },

  payBtn: {
    position: "absolute",
    bottom: 20,
    left: 12,
    right: 12,
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  payText: { color: "#fff", fontSize: 16, fontWeight: "700" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  invoiceCard: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 16,
    maxHeight: "80%",
  },

  invoiceTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12,
  },

  invoiceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  invoiceItem: { fontSize: 14, fontWeight: "600" },
  invoiceMeta: { fontSize: 12, color: COLORS.muted },
  invoicePrice: { fontSize: 14, fontWeight: "700" },

  invoiceActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 14,
  },

  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  cancelText: { fontWeight: "700" },

  confirmBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  confirmText: { color: "#fff", fontWeight: "800" },
});


// import React, { useMemo, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { Ionicons } from "@expo/vector-icons";
// import CustomHeader from "../../components/CustomHeader";
// import { createOrder, clearCart } from "../../api/product.api";

// /* ================= COLORS ================= */
// const COLORS = {
//   primary: "#6b67b2",
//   background: "#e9edff",
//   card: "#ffffff",
//   border: "#e5e7eb",
//   muted: "#6b7280",
//   successBg: "#e9f7ec",
// };

// export default function PaymentScreen({ route, navigation }) {
//   const cartItems = route?.params?.orderItems || [];
//   const [paymentMethod, setPaymentMethod] = useState("COD");
//   const [placing, setPlacing] = useState(false);

//   /* ================= NORMALIZE CART ================= */
//   const items = useMemo(
//     () =>
//       cartItems.map((item) => ({
//         variantId: Number(item.id),
//         name: item.callNameOfProduct,
//         brand: item.brandName,
//         meta: `${item.size} | ${item.colorName}`,
//         rate: Number(item.rate),
//         qty: Number(item.qty || 1),
//         discount: Number(item.discount || 0),
//       })),
//     [cartItems]
//   );

//   const validItems = items.filter((i) => i.variantId && i.rate > 0);

//   /* ================= BILL ================= */
//   const itemsTotal = validItems.reduce(
//     (s, i) => s + i.rate * i.qty - i.discount,
//     0
//   );
//   const DELIVERY = 30;
//   const HANDLING = 5;
//   const grandTotal = itemsTotal + DELIVERY + HANDLING;

//   /* ================= PLACE ORDER ================= */
//   const handlePlaceOrder = async () => {
//     if (!validItems.length) {
//       Alert.alert("Cart Empty");
//       return;
//     }

//     const payload = {
//       orderStatus: "PLACED",
//       paymentMode: paymentMethod,
//       paymentStatus: "PENDING",
//       preferredLanguage: "en",
//       items: validItems.map((i) => ({
//         variantId: i.variantId,
//         rate: i.rate,
//         discount: i.discount,
//       })),
//     };

//     try {
//       setPlacing(true);
//       await createOrder(payload);
//       await clearCart();

//       Alert.alert("Order Placed Successfully");

//       navigation.reset({
//         index: 0,
//         routes: [{ name: "Main" }],
//       });
//     } catch (e) {
//       Alert.alert("Order Failed");
//     } finally {
//       setPlacing(false);
//     }
//   };

//   /* ================= UI ================= */
//   return (
//     <SafeAreaView style={styles.safe}>
//       <CustomHeader title="Payment" onBack={() => navigation.goBack()} />

//       <ScrollView contentContainerStyle={styles.container}>
//         {/* ================= ITEMS CARD ================= */}
//         <View style={styles.card}>
//           {validItems.map((item, idx) => (
//             <View
//               key={idx}
//               style={[
//                 styles.itemRow,
//                 idx !== validItems.length - 1 && styles.divider,
//               ]}
//             >
//               <View style={{ flex: 1 }}>
//                 <Text style={styles.itemTitle}>{item.name}</Text>
//                 <Text style={styles.itemSub}>{item.brand}</Text>
//                 <Text style={styles.itemMeta}>{item.meta}</Text>
//               </View>

//               <View style={styles.right}>
//                 <View style={styles.qtyPill}>
//                   <Text style={styles.qtyText}>Qty: {item.qty}</Text>
//                 </View>
//                 <Text style={styles.price}>₹{item.rate}</Text>
//               </View>
//             </View>
//           ))}
//         </View>

//         {/* ================= BILL DETAILS ================= */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Bill details</Text>
//           <BillRow label="Items total" value={`₹${itemsTotal}`} />
//           <BillRow label="Delivery charge" value={`₹${DELIVERY}`} />
//           <BillRow label="Handling charge" value={`₹${HANDLING}`} />
//           <View style={styles.divider} />
//           <BillRow label="Grand total" value={`₹${grandTotal}`} bold />
//         </View>

//         {/* ================= PAYMENT METHOD ================= */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Payment Method</Text>

//           <PaymentOption
//             label="Cash on Delivery"
//             selected={paymentMethod === "COD"}
//             onPress={() => setPaymentMethod("COD")}
//           />
//           <PaymentOption
//             label="UPI"
//             selected={paymentMethod === "UPI"}
//             onPress={() => setPaymentMethod("UPI")}
//           />
//           <PaymentOption
//             label="Debit / Credit Card"
//             selected={paymentMethod === "CARD"}
//             onPress={() => setPaymentMethod("CARD")}
//           />
//         </View>
//       </ScrollView>

//       {/* ================= PAY BUTTON ================= */}
//       <TouchableOpacity
//         style={styles.payBtn}
//         onPress={handlePlaceOrder}
//         disabled={placing}
//       >
//         <Text style={styles.payText}>Pay ₹{grandTotal}</Text>
//       </TouchableOpacity>
//     </SafeAreaView>
//   );
// }

// /* ================= SMALL COMPONENTS ================= */

// const BillRow = ({ label, value, bold }) => (
//   <View style={styles.billRow}>
//     <Text style={[styles.billText, bold && styles.bold]}>{label}</Text>
//     <Text style={[styles.billText, bold && styles.bold]}>{value}</Text>
//   </View>
// );

// const PaymentOption = ({ label, selected, onPress }) => (
//   <TouchableOpacity
//     style={[
//       styles.payOption,
//       selected && { backgroundColor: COLORS.successBg },
//     ]}
//     onPress={onPress}
//   >
//     <Ionicons
//       name={selected ? "radio-button-on" : "radio-button-off"}
//       size={20}
//       color={COLORS.primary}
//     />
//     <Text style={styles.payLabel}>{label}</Text>
//   </TouchableOpacity>
// );

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: COLORS.background },
//   container: { padding: 12, paddingBottom: 120 },

//   card: {
//     backgroundColor: COLORS.card,
//     borderRadius: 18,
//     padding: 14,
//     marginBottom: 14,
//   },

//   sectionTitle: { fontSize: 15, fontWeight: "700", marginBottom: 10 },

//   itemRow: { flexDirection: "row", paddingVertical: 12 },
//   itemTitle: { fontSize: 14, fontWeight: "700" },
//   itemSub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
//   itemMeta: { fontSize: 12, color: COLORS.muted },

//   right: { alignItems: "flex-end" },

//   qtyPill: {
//     borderWidth: 1,
//     borderColor: COLORS.primary,
//     borderRadius: 12,
//     paddingHorizontal: 10,
//     paddingVertical: 2,
//   },

//   qtyText: { fontSize: 12, fontWeight: "600", color: COLORS.primary },

//   price: { fontSize: 14, fontWeight: "700", marginTop: 6 },

//   billRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingVertical: 6,
//   },

//   billText: { fontSize: 14 },
//   bold: { fontWeight: "700" },

//   divider: {
//     height: 1,
//     backgroundColor: COLORS.border,
//     marginVertical: 10,
//   },

//   payOption: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 12,
//     padding: 12,
//     borderRadius: 12,
//     marginBottom: 8,
//   },

//   payLabel: { fontSize: 14, fontWeight: "600" },

//   payBtn: {
//     position: "absolute",
//     bottom: 20,
//     left: 12,
//     right: 12,
//     backgroundColor: COLORS.primary,
//     padding: 16,
//     borderRadius: 14,
//     alignItems: "center",
//   },

//   payText: { color: "#fff", fontSize: 16, fontWeight: "700" },
// });

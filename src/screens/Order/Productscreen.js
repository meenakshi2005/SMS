// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TextInput,
//   TouchableOpacity,
//   Alert,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import HomeHeader from "../../components/HomeHeader";
// import CustomDropdown from "../../components/CustomDropdown";
// import { useCart } from "../../context/CartContext";
// import { Ionicons } from "@expo/vector-icons";

// import { fetchFamily, fetchBrand } from "../../api/product.api";
// import CustomHeader from "../../components/CustomHeader";

// /* ================= COLORS ================= */

// const PRIMARY = "#625fad";

// const COLORS = {
//   primary: "#625fad",
//   background: "#b3c9ff83",
//   card: "#ffffff",
//   border: "#d0d1d2",
//   muted: "#64748b",
//   Green: "#16a34a",
//   Red: "#f15526",
// };

// /* ================= STATIC OPTIONS ================= */

// const CATEGORY_OPTIONS = [
//   { label: "PVC", value: "PVC" },
//   { label: "CPVC", value: "CPVC" },
// ];

// const SIZE_OPTIONS = [
//   { label: "1 inch", value: "1 inch" },
//   { label: "2 inch", value: "2 inch" },
// ];

// const COLOR_OPTIONS = [
//   { label: "White", value: "White" },
//   { label: "Grey", value: "Grey" },
//   { label: "Black", value: "Black" },
//   { label: "Blue", value: "Blue" },
//   { label: "Green", value: "Green" },
//   { label: "Red", value: "Red" },
// ];

// const COLOR_CODE_MAP = {
//   White: "#ffffff",
//   Grey: "#9ca3af",
//   Black: "#111827",
//   Blue: "#2563eb",
//   Green: "#16a34a",
//   Red: "#f15526",
// };

// /* ================= SCREEN ================= */

// export default function CreateOrderScreen({ navigation }) {
//   const { addToCart } = useCart();
// const [allItems, setAllItems] = useState([]);

//   /* -------- FORM STATE -------- */

//   const [language, setLanguage] = useState("en");
//   const [family, setFamily] = useState(null);
//   const [brand, setBrand] = useState(null);
//   const [category, setCategory] = useState(null);
//   const [size, setSize] = useState(null);
//   const [color, setColor] = useState(null);
//   const [qty, setQty] = useState("1");
//   const [payment, setPayment] = useState(null);

//   /* -------- DROPDOWN DATA -------- */

//   const [families, setFamilies] = useState([]);
//   const [brands, setBrands] = useState([]);

//   /* ================= LOAD FAMILY ================= */

//   useEffect(() => {
//     loadFamilies();
//   }, []);

//   const loadFamilies = async () => {
//     try {
//       const res = await fetchFamily();
//       setFamilies(
//         res?.data?.map((f) => ({
//           label: f.familyName,
//           value: f.familyName,
//         })) || []
//       );
//     } catch (e) {
//       console.log("Family load error", e);
//     }
//   };

//   /* ================= LOAD BRAND ================= */

//   useEffect(() => {
//     if (family) loadBrands(family);
//   }, [family]);

//   const loadBrands = async (familyName) => {
//     try {
//       const res = await fetchBrand(familyName);
//       setBrands(
//         res?.data?.map((b) => ({
//           label: b.brandName,
//           value: b.brandName,
//         })) || []
//       );
//     } catch (e) {
//       console.log("Brand load error", e);
//     }
//   };
//   const handlePlaceOrderNavigate = () => {
//   if (!family || !brand || !qty || !color) {
//     Alert.alert("Please fill required fields");
//     return;
//   }

//   // Current form item
//   const currentItem = {
//     LANGUAGE: language,
//     FAMILY: family,
//     BRAND: brand,
//     CATEGORY: category,
//     SIZE: size,
//     COLOR: color,
//     QTY: qty,
//   };

//   // Merge already added items + current item
//   const orderItems =
//     allItems.length > 0 ? [...allItems, currentItem] : [currentItem];

//   console.log("====== PLACE ORDER ITEMS ======");
//   console.log(JSON.stringify(orderItems, null, 2));
//   console.log("================================");

//   navigation.navigate("Checkout", {
//     orderItems,
//     address: "London, UK", // replace with dynamic address later
//   });
// };


//   /* ================= ACTIONS ================= */

//   const handleAddToCart = () => {
//     if (!family || !brand || !qty || !color) {
//       Alert.alert("Please fill required fields");
//       return;
//     }

//     addToCart({
//       LANGUAGE: language,
//       FAMILY: family,
//       BRAND: brand,
//       CATEGORY: category,
//       SIZE: size,
//       COLOR: color,
//       QTY: qty,
//       PAYMENT: payment,
//     });

//     Alert.alert("Added to Cart");
//     navigation.goBack();
//   };

// const handleAddMoreLog = () => {
//   if (!family || !brand || !qty || !color) {
//     Alert.alert("Please fill required fields");
//     return;
//   }

//   const payload = {
//     LANGUAGE: language,
//     FAMILY: family,
//     BRAND: brand,
//     CATEGORY: category,
//     SIZE: size,
//     COLOR: color,
//     QTY: qty,
//     PAYMENT: payment,
//   };

//   // ✅ Add item to list
//   setAllItems((prev) => [...prev, payload]);

//   // ✅ Console log
//   console.log("====== ADD MORE ITEM DATA ======");
//   console.log(JSON.stringify(payload, null, 2));
//   console.log("================================");

//   // ✅ Reset form
//   setFamily(null);
//   setBrand(null);
//   setCategory(null);
//   setSize(null);
//   setColor(null);
//   setQty("1");
//   setPayment(null);
// };



//   const placeOrder = () => {
//     if (!payment) {
//       Alert.alert("Select payment method");
//       return;
//     }

//     addToCart({
//       LANGUAGE: language,
//       FAMILY: family,
//       BRAND: brand,
//       CATEGORY: category,
//       SIZE: size,
//       COLOR: color,
//       QTY: qty,
//       PAYMENT: payment,
//       orderStatus: "PLACED",
//     });

//     Alert.alert("Order Placed Successfully");
//     navigation.reset({
//       index: 0,
//       routes: [{ name: "Main" }],
//     });
//   };

//   /* ================= UI ================= */

//   return (
//     <SafeAreaView style={styles.safe}>
//       {/* <HomeHeader navigation={navigation} /> */}
// <CustomHeader navigation={navigation} title={"Create Order"}/>
//       <ScrollView contentContainerStyle={styles.container}>
//         {allItems.length > 0 && (
//   <View style={styles.itemsList}>
//     <Text style={styles.itemsTitle}>Added Items</Text>

//     {allItems.map((item, index) => (
//       <View key={index} style={styles.itemCard}>
//         <Text style={styles.itemText}>
//           {index + 1}. {item.FAMILY} - {item.BRAND}
//         </Text>

//         <Text style={styles.itemSubText}>
//           {item.CATEGORY} | {item.SIZE} | {item.COLOR} | Qty: {item.QTY}
//         </Text>
//       </View>
//     ))}
//   </View>
// )}

//         <View style={styles.card}>
//           {/* <Text style={styles.title}>Create Order</Text> */}

//           {/* Family */}
//           <CustomDropdown
//             heading="Product Family"
//             data={families}
//             labelField="label"
//             valueField="value"
//             selectedValue={family}
//             setSelectedValue={(item) => {
//               setFamily(item.value);
//               setBrand(null);
//             }}
//             placeholder="Select Family"
//             search
//             searchPlaceholder="Search family"
//           />

//           {/* Brand */}
//           <CustomDropdown
//             heading="Brand"
//             data={brands}
//             labelField="label"
//             valueField="value"
//             selectedValue={brand}
//             setSelectedValue={(item) => setBrand(item.value)}
//             placeholder="Select Brand"
//             search
//             searchPlaceholder="Search Brand"
//           />

//           {/* Category */}
//           <CustomDropdown
//             heading="Category"
//             data={CATEGORY_OPTIONS}
//             labelField="label"
//             valueField="value"
//             selectedValue={category}
//             setSelectedValue={(item) => setCategory(item.value)}
//             placeholder="Select Category"
//           />

//           {/* Size */}
//           <CustomDropdown
//             heading="Size"
//             data={SIZE_OPTIONS}
//             labelField="label"
//             valueField="value"
//             selectedValue={size}
//             setSelectedValue={(item) => setSize(item.value)}
//             placeholder="Select Size"
//           />

//           {/* Color (Radio Buttons) */}
//           {/* Color (Radio Buttons with Color Code) */}
//           {/* Color (Only Color Dots) */}
//           <View style={styles.field}>
//             <Text style={styles.label}>Color</Text>

//             <View style={styles.colorDotGroup}>
//               {COLOR_OPTIONS.map((item) => {
//                 const selected = color === item.value;

//                 return (
//                   <TouchableOpacity
//                     key={item.value}
//                     style={[
//                       styles.colorDotWrapper,
//                       selected && styles.colorDotSelected,
//                     ]}
//                     onPress={() => setColor(item.value)}
//                     activeOpacity={0.8}
//                   >
//                     <View
//                       style={[
//                         styles.colorDot,
//                         {
//                           backgroundColor: COLOR_CODE_MAP[item.value],
//                           borderColor:
//                             item.value === "White"
//                               ? COLORS.border
//                               : "transparent",
//                         },
//                       ]}
//                     />
//                   </TouchableOpacity>
//                 );
//               })}
//             </View>
//           </View>

//           {/* Quantity */}
//           <View style={styles.field}>
//             <Text style={styles.label}>Quantity</Text>

//             <View style={styles.qtyContainer}>
//               {/* Decrease */}
//               <TouchableOpacity
//                 style={styles.qtyBtn}
//                 onPress={() =>
//                   setQty((prev) =>
//                     Math.max(0, Number(prev || 0) - 1).toString()
//                   )
//                 }
//               >
//                 <Text style={styles.qtyBtnText}>−</Text>
//               </TouchableOpacity>

//               {/* Input */}
//               <TextInput
//                 style={styles.qtyInput}
//                 keyboardType="numeric"
//                 value={qty}
//                 placeholder="0"
//                 placeholderTextColor={COLORS.muted}
//                 onChangeText={(val) => {
//                   if (/^\d*$/.test(val)) {
//                     setQty(val === "" ? "" : Number(val).toString());
//                   }
//                 }}
//               />

//               {/* Increase */}
//               <TouchableOpacity
//                 style={styles.qtyBtn}
//                 onPress={() =>
//                   setQty((prev) => (Number(prev || 0) + 1).toString())
//                 }
//               >
//                 <Text style={styles.qtyBtnText}>+</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//           {/* Add More */}
//           <TouchableOpacity
//             onPress={handleAddMoreLog}
//             style={styles.addMoreWrap}
//           >
//             <View style={styles.addMoreRow}>
//               {/* <Ionicons name="add" size={16} color={COLORS.primary} /> */}
//               <Text style={styles.addMoreText}>Add more item</Text>
//             </View>
//           </TouchableOpacity>
//         </View>
//         {/* Buttons Row */}
//         <View style={styles.buttonRow}>
//           <TouchableOpacity
//             style={[styles.primaryBtn, styles.halfBtn]}
//             onPress={handleAddToCart}
//           >
//             <Text style={styles.primaryText}>Add to Cart</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//   style={[styles.outlineBtn, styles.halfBtn]}
//   onPress={handlePlaceOrderNavigate}
// >
//   <Text style={styles.outlineText}>Place Order</Text>
// </TouchableOpacity>

//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },
//   container: {
//     padding: 16,
//   },
//   card: {
//     backgroundColor: COLORS.card,
//     borderRadius: 16,
//     padding: 20,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: "700",
//     marginBottom: 16,
//   },
//   field: {
//     marginBottom: 14,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: "600",
//     marginBottom: 6,
//     color: "#374151",
//   },

//   /* Radio */
//   radioGroup: {
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderRadius: 12,
//     padding: 12,
//   },
//   radioItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 10,
//   },
//   radioOuter: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: COLORS.muted,
//     marginRight: 12,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   colorDotGroup: {
//     flexDirection: "row",
//     gap: 14,
//   },

//   colorDotWrapper: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 2,
//     borderColor: "transparent",
//   },

//   colorDotSelected: {
//     borderColor: COLORS.primary,
//   },

//   colorDot: {
//     width: 22,
//     height: 22,
//     borderRadius: 11,
//     borderWidth: 1,
//   },
// itemsList: {
//   backgroundColor: COLORS.card,
//   borderRadius: 12,
//   padding: 16,
//   marginBottom: 16,
// },

// itemsTitle: {
//   fontSize: 16,
//   fontWeight: "700",
//   marginBottom: 10,
//   color: COLORS.primary,
// },

// itemCard: {
//   paddingVertical: 8,
//   borderBottomWidth: 1,
//   borderBottomColor: COLORS.border,
// },

// itemText: {
//   fontSize: 14,
//   fontWeight: "600",
//   color: "#111827",
// },

// itemSubText: {
//   fontSize: 12,
//   color: COLORS.muted,
//   marginTop: 2,
// },

//   radioOuterSelected: {
//     borderColor: COLORS.primary,
//   },
//   radioInner: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: COLORS.primary,
//   },
//   radioLabel: {
//     fontSize: 15,
//     color: "#374151",
//   },
//   radioLabelSelected: {
//     fontWeight: "600",
//     color: COLORS.primary,
//   },

//   /* Quantity */
//   qtyContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderRadius: 12,
//     overflow: "hidden",
//   },
//   qtyBtn: {
//     width: 44,
//     height: 44,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#f1f5f9",
//   },
//   qtyBtnText: {
//     fontSize: 22,
//     fontWeight: "700",
//     color: COLORS.primary,
//   },
//   qtyInput: {
//     flex: 1,
//     height: 44,
//     textAlign: "center",
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#111827",
//   },
//   fullBtn: {
//     width: "100%",
//     paddingVertical: 14,
//     borderRadius: 10,
//     alignItems: "center",
//     marginBottom: 14,
//   },

//   buttonRow: {
//     flexDirection: "row",
//     gap: 12,
//     marginTop: 30,
//   },

//   halfBtn: {
//     flex: 1,
//     paddingVertical: 14,
//     borderRadius: 10,
//     alignItems: "center",
//   },

//   primaryBtn: {
//     backgroundColor: COLORS.primary,
//   },

//   primaryText: {
//     color: COLORS.card,
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   addMoreWrap: {
//     alignItems: "center",
//     marginVertical: 14,
//   },

//   addMoreRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 4,
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.primary,
//     // paddingBottom: 2,
//   },

//   addMoreRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 6,
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//     borderWidth: 1,
//     borderColor: COLORS.primary,
//     borderRadius: 20,
//     backgroundColor: COLORS.card,
//   },
//   outlineBtn: {
//     backgroundColor: COLORS.card,
//     borderWidth: 1.5,
//     borderColor: COLORS.primary,
//     paddingBottom: 4,
//   },

//   outlineText: {
//     color: COLORS.primary,
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });

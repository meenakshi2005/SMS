import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getOrdersByUser } from "../../api/product.api";
import CustomHeader from "../../components/CustomHeader";

export default function ExistingOrderScreen() {
  const ACCENT_COLOR = "#625fad";

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const mapOrderStatus = (status) => {
    switch (status) {
      case "PLACED":
        return "Placed";
      case "SHIPPED":
        return "Shipped";
      case "DELIVERED":
        return "Delivered";
      case "CANCELLED":
        return "Cancelled";
      default:
        return "Pending";
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await getOrdersByUser();
      const apiOrders = res.data || [];

      const formattedOrders = apiOrders.map((order) => ({
        orderId: order.orderId,
        orderNumber: `#${order.orderNumber}`,
        date: new Date(order.createdAt).toDateString(),
        items: order.items?.length || 0,
        total: `₹${order.netAmount}`,
        status: mapOrderStatus(order.orderStatus),

        // 🔥 keep raw data for modal
        raw: order,
      }));

      setOrders(formattedOrders);
    } catch (error) {
      console.log("❌ Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return { bg: "#E6F4EA", text: "#1E7E34" };
      case "Pending":
        return { bg: "#FFF4E5", text: "#E67E22" };
      case "Shipped":
        return { bg: "#E3F2FD", text: ACCENT_COLOR };
      case "Cancelled":
        return { bg: "#FFEBEE", text: "#C62828" };
      default:
        return { bg: "#F5F5F5", text: "#757575" };
    }
  };

  const openModal = (order) => {
    setSelectedOrder(order);
    setModalVisible(true);
  };

  const renderOrder = ({ item }) => {
    const statusColors = getStatusColor(item.status);

    return (
      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderNumber}>{item.orderNumber}</Text>
            <Text style={styles.orderDate}>{item.date}</Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusColors.bg },
            ]}
          >
            <Text
              style={[styles.statusText, { color: statusColors.text }]}
            >
              {item.status}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.orderDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Items</Text>
            <Text style={styles.detailValue}>{item.items}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Total</Text>
            <Text style={styles.detailValue}>{item.total}</Text>
          </View>
        </View>

        {/* ✅ VIEW DETAILS */}
        <TouchableOpacity
          style={[styles.viewDetailsButton, { backgroundColor: ACCENT_COLOR }]}
          onPress={() => openModal(item)}
        >
          <Text style={styles.viewDetailsText}>View Details</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F7FB" }}>
      <CustomHeader title="Existing Orders" />

      <View style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" color={ACCENT_COLOR} />
        ) : (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.orderId.toString()}
            renderItem={renderOrder}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No orders yet!</Text>
                <Text style={styles.emptySubtext}>
                  Your order history will appear here
                </Text>
              </View>
            )}
          />
        )}
      </View>

      {/* ================= MODAL ================= */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Order Details</Text>

            {selectedOrder && (
              <>
                <Detail label="Order ID" value={selectedOrder.orderNumber} />
                <Detail label="Date" value={selectedOrder.date} />
                <Detail label="Items" value={selectedOrder.items} />
                <Detail label="Total" value={selectedOrder.total} />
                <Detail label="Status" value={selectedOrder.status} />
              </>
            )}

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* ===== Small Component ===== */
const Detail = ({ label, value }) => (
  <View style={styles.modalRow}>
    <Text style={styles.modalLabel}>{label}</Text>
    <Text style={styles.modalValue}>{value}</Text>
  </View>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  orderCard: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 4,
  },

  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  orderNumber: { fontSize: 18, fontWeight: "700" },
  orderDate: { fontSize: 13, color: "#757575" },

  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  statusText: { fontSize: 12, fontWeight: "700" },

  divider: { height: 1, backgroundColor: "#E5E5E5", marginBottom: 16 },

  orderDetails: { marginBottom: 12 },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  viewDetailsButton: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  viewDetailsText: { color: "#fff", fontWeight: "700" },

  emptyContainer: { alignItems: "center", marginTop: 80 },
  emptyText: { fontSize: 18, fontWeight: "600" },

  /* ===== MODAL ===== */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  modalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  modalLabel: { color: "#757575" },
  modalValue: { fontWeight: "600" },

  closeBtn: {
    marginTop: 16,
    backgroundColor: "#625fad",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  closeText: { color: "#fff", fontWeight: "700" },
});

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import MenuBottom from "../../Home/MenuBottom";

const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 48) / 3; // 12 padding + 12*3 spacing entre cards

export default function Marcas() {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState("");

  const stores = Array(9).fill({
    name: "Bemol Eletrônicos",
    promo: "3485 Active Promotions",
    logo: require("../../assets/bemol-icon.png"),
  });

  return (
    <View style={styles.container}>
      {/* 🔵 TOPO FIXO */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Stores</Text>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={styles.filterButton}
        >
          <Ionicons name="filter-outline" size={24} color="#111" />
        </TouchableOpacity>
      </View>

      {/* 🔵 CONTEÚDO */}
      <ScrollView
        contentContainerStyle={{ padding: 12, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Offers from the Best Stores</Text>
        <Text style={styles.subtitle}>Find the deals from all stores</Text>

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="What are you looking for?"
            placeholderTextColor="#999"
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
          />
          <Ionicons name="search-outline" size={22} color="#555" />
        </View>

        {/* GRID DE LOJAS */}
        <View style={styles.grid}>
          {stores.map((item, index) => (
            <TouchableOpacity key={index} style={[styles.card, { width: cardWidth }]}>
              <Image source={item.logo} style={styles.logo} />
              <Text style={styles.storeName}>{item.name}</Text>
              <Text style={styles.storePromo}>{item.promo}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOTÃO SEE ALL */}
        <TouchableOpacity style={styles.btnSeeAll}>
          <Text style={styles.btnSeeAllText}>See all stores</Text>
          <Ionicons name="chevron-down" size={18} color="#000" />
        </TouchableOpacity>
      </ScrollView>

      {/* 🔵 MENU FIXO */}
      <MenuBottom />

      {/* 🔵 MODAL DE FILTRO */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 20 }}>
              Filter Stores
            </Text>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalButton}>
              <Text style={{ color: "#fff", fontWeight: "600" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    height: 100,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    paddingTop: 10,
  },
  backButton: {
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 8,
    borderColor: "#eee",
    borderWidth: 1,
  },
  filterButton: { padding: 8, backgroundColor: "#fff" },
  headerTitle: { fontSize: 18, fontWeight: "600", textAlign: "center" },

  title: { fontSize: 22, fontWeight: "700", textAlign: "center", marginTop: 0 },
  subtitle: { fontSize: 14, color: "#666", textAlign: "center", marginBottom: 20 },

  searchContainer: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 12,
    height: 48,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 20,
  },
  searchInput: { flex: 1, fontSize: 14, paddingVertical: 10 },

  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderRadius: 12,
    elevation: 2,
    alignItems: "center",
    marginBottom: 20,
  },
  logo: { width: 40, height: 40, marginBottom: 8, borderRadius: 50 },
  storeName: { fontSize: 13, fontWeight: "700", textAlign: "center" },
  storePromo: { fontSize: 11, color: "#888", textAlign: "center", marginTop: 4 },

  btnSeeAll: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#fff",
    elevation: 2,
    marginTop: 10,
  },
  btnSeeAllText: { fontSize: 14, fontWeight: "600", marginRight: 5 },

  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  modalButton: {
    marginTop: 20,
    backgroundColor: "#111",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
});

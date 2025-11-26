import React, { useState, useRef } from "react";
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
const cardWidth = (screenWidth - 48) / 3;

export default function Marcas() {
  const navigation = useNavigation();
  const scrollRef = useRef<ScrollView>(null);

  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showAll, setShowAll] = useState(false);

  const stores = Array(30).fill({
    name: "Bemol Eletrônicos",
    promo: "3485 Active Promotions",
    logo: require("../../assets/bemol-icon.png"),
  });

  // quantidade padrão de itens antes do "ver mais"
  const visibleStores = showAll ? stores : stores.slice(0, 9);

  const toggleShowAll = () => {
    if (showAll) {
      // voltar ao topo ao retornar
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }
    setShowAll(!showAll);
  };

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
      </View>

      {/* 🔵 CONTEÚDO */}
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ padding: 12, paddingBottom: 150 }}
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
          {visibleStores.map((item, index) => (
          <TouchableOpacity
  key={index}
  style={[styles.card, { width: cardWidth }]}
 onPress={() =>
  navigation.navigate("CategoriaSub", { title: item.name })
}
>
              <Image source={item.logo} style={styles.logo} />
              <Text style={styles.storeName}>{item.name}</Text>
              <Text style={styles.storePromo}>{item.promo}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOTÃO SEE ALL / RETURN */}
        <TouchableOpacity style={styles.btnSeeAll} onPress={toggleShowAll}>
          <Text style={styles.btnSeeAllText}>
            {showAll ? "Back to top" : "See all stores"}
          </Text>

          <Ionicons
            name={showAll ? "chevron-up" : "chevron-down"}
            size={18}
            color="#000"
          />
        </TouchableOpacity>
      </ScrollView>

      {/* 🔵 MENU FLUTUANTE */}
      <View style={styles.menuFloating}>
        <MenuBottom />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", },

  header: {
    height: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    paddingTop: 10,
  
  },
  backButton: {
    position: "absolute",
    left: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 8,
    borderColor: "#eee",
    borderWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },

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

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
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

  menuFloating: {
    position: "absolute",
    bottom: 30,
    left: 3,
    right: 3,
    borderRadius: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

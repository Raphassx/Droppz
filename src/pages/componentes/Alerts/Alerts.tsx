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

export default function Alerts() {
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

        <Text style={styles.headerTitle}>My Alerts</Text>
      </View>

    {/* 🔵 CONTEÚDO */}
<ScrollView contentContainerStyle={{ padding: 20,backgroundColor:'#F1F5F8' }}>

  {/* 🔴 Título principal */}
 
  <Text style={{ fontSize: 26, fontWeight: "800", color: "#d60000" }}>
     <Ionicons
      name="flag-outline"
      size={22}
      color='#d60000'
    />Craving
  </Text>
  <Text style={{ fontSize: 26, fontWeight: "800", marginTop: -5,left:25 }}>
    alerts
  </Text>

  {/* 🔵 Alert suggestions */}
  <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 25, marginBottom: 10 }}>
    Alert suggestions
  </Text>

  {/* 🔵 Cards horizontais */}
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    {[1, 2, 3, 4, 5].map((item) => (
      <View
        key={item}
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          elevation: 3,
          width: 120,
          padding: 12,
          marginRight: 18,
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/freezer.png")}
          style={{ width: 60, height: 60 }}
          resizeMode="contain"
        />
        <Text style={{ fontSize: 13, fontWeight: "600", marginTop: 8 }}>
          Smartphone
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#04A251",
            marginTop: 0,
            width: 25,
            height: 25,
            borderRadius: 14,
            alignItems: "center",
            justifyContent: "center",
            left:55,
            top:15,
            marginBottom:4,
          }}
        >
          <Ionicons name="add" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    ))}
  </ScrollView>

  {/* 🔵 My List */}
  <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 30, marginBottom: 10 }}>
    ✔ My list
  </Text>

  {["Shoes", "TV", "Kit", "Eletronics","Cleaning","Kitchen"].map((item, index) => (
    <View
      key={index}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        elevation: 2,
        marginBottom: 12,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Ionicons name="flag" size={20} color="#00c853" style={{ marginRight: 10 }} />
        <Text style={{ fontSize: 16 }}>{item}</Text>
      </View>

      <TouchableOpacity>
        <Ionicons name="trash-outline" size={22} color="#444" />
      </TouchableOpacity>
    </View>
  ))}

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
    paddingVertical: 22,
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

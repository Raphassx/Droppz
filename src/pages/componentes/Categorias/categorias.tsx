import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import MenuBottom from "../../Home/MenuBottom";
import FiltroCategorias from "./Filtrocategorias"; // ⬅️ IMPORTAÇÃO DO MODAL

export default function Categorias() {
  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false); // ⬅️ CONTROLE DO MODAL

  const categories = [
    { id: 1, title: "Eletroportáteis", img: require("../../assets/categoria.png") },
    { id: 2, title: "Camas e Bebês", img: require("../../assets/categoria.png") },
    { id: 3, title: "Eletrônicos", img: require("../../assets/categoria.png") },
    { id: 4, title: "Casa Inteligente", img: require("../../assets/categoria.png") },
    { id: 5, title: "Ferramentas", img: require("../../assets/categoria.png") },
    { id: 6, title: "Automotivo", img: require("../../assets/categoria.png") },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff", bottom: 30 }}>

      {/* 🔵 TOPO FIXO */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#111" />
        </TouchableOpacity>

        {/* 🔵 TÍTULO + BOTÃO DE FILTRO */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.headerTitle}>Category</Text>

          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            style={{ marginLeft: 10 }}
          >
            <Ionicons name="filter-outline" size={24} color="#f12222" />
          </TouchableOpacity>
        </View>

        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        
        {/* 🔵 CARROSSEL */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 20 }}
        >
          <Image
            source={require("../../assets/bannerCategorias.png")}
            style={styles.banner}
          />

          <Image
            source={require("../../assets/bannerCategorias2.png")}
            style={[styles.banner, { marginLeft: 12 }]}
          />
        </ScrollView>

        {/* 🔵 Best Categories */}
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
          <Ionicons
            name="trending-up-outline"
            size={22}
            color="#f12222"
            style={{ marginLeft: 6 }}
          />
          <Text style={styles.bestTitle}> Best Categories</Text>
        </View>

        {/* 🔵 CARDS */}
        <View style={styles.grid}>
          {categories.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <Image source={item.img} style={styles.cardImage} />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSub}>3485 Active Promotions</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <MenuBottom />

      {/* 🔵 MODAL DO FILTRO */}
      <FiltroCategorias
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    top: 35,
  },

  backButton: {
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 8,
    borderColor: "#eee",
    borderWidth: 1,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  container: {
    padding: 12,
  },

  banner: {
    width: 300,
    height: 140,
    borderRadius: 12,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 2,
  },

  cardImage: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
  },

  cardSub: {
    fontSize: 11,
    color: "#777",
    marginTop: 3,
  },

  bestTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
});

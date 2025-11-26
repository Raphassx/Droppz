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

export default function Marcas() {
  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false);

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

        <Text style={styles.headerTitle}>Stores</Text>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={styles.filterButton}
        >
          <Ionicons name="filter-outline" size={24} color="#111" />
        </TouchableOpacity>
      </View>

      {/* 🔵 Conteúdo */}
      <ScrollView contentContainerStyle={styles.container}>


      </ScrollView>

      <MenuBottom />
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

  filterButton: {
    padding: 8,
    backgroundColor: "#fff",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },

  container: {
    padding: 12,
    paddingBottom: 0,
  },

});

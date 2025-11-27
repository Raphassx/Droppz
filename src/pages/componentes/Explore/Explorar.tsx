import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MenuBottom from "../../Home/MenuBottom";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../../../@types/navigation";

const screenWidth = Dimensions.get("window").width;

export default function Explorar() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  // 🔵 PRODUTO PADRÃO PARA ENVIAR AO Produto.tsx
  const produtoFake = {
    title: "Refrigerator Frost Free 310L",
    price: 2999.99,
    oldPrice: 3499.99,
    store: "Bemol",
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

        <Text style={styles.headerTitle}>Explore</Text>
      </View>

      {/* 🔵 CONTEÚDO */}
      <ScrollView contentContainerStyle={styles.content}>
        
        <Text style={styles.sectionTitle}>
          Explore real photos posted{"\n"}by the community
        </Text>

        {/* GRID DE FOTOS */}
        <View style={styles.photoGrid}>
          {Array(12)
            .fill(0)
            .map((_, index) => (
              <TouchableOpacity
                key={index}
                style={styles.photoCard}
                onPress={() => navigation.navigate("Produto", { produto: produtoFake })}
              >
                <Image
                  source={require("../../assets/explorar2.png")}
                  style={styles.photo}
                />
              </TouchableOpacity>
            ))}
        </View>

      </ScrollView>

      {/* 🔵 MENU FLUTUANTE */}
      <View style={styles.menuFloating}>
        <MenuBottom />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    height: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    elevation: 4,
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
    borderWidth: 1,
    borderColor: "#eee",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  content: {
    padding: 12,
    paddingBottom: 180,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    marginTop: 5,
  },

  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  photoCard: {
    width: (screenWidth - 48) / 3,
    height: 110,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#eee",
    marginBottom: 12,
  },

  photo: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  menuFloating: {
    position: "absolute",
    bottom: 30,
    left: 3,
    right: 3,
    borderRadius: 20,
    elevation: 10,
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

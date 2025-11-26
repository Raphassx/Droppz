import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../@types/navigation"; 
import ProdutosRecentes from '../../Home/ProdutosRecentes';
import RecentlyViewed from "../../componentes/RecentlyViewed";
import BannerCategoriaSub from "./BannerCategoriaSub";

type CategoriaSubRouteProp = RouteProp<RootStackParamList, "CategoriaSub">;
type CategoriaSubNavProp = NativeStackNavigationProp<RootStackParamList, "CategoriaSub">;

export default function CategoriaSub() {
  const navigation = useNavigation<CategoriaSubNavProp>();
  const route = useRoute<CategoriaSubRouteProp>();
  const { title } = route.params;

  const submenuItems = [
    "Ar Condicionado",
    "Ventiladores",
    "Televisões",
    "Freezer",
    "Caixa de Som",
  ];

  const [selected, setSelected] = React.useState(submenuItems[0]);

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#111" />
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <View style={{ width: 28 }} />
      </View>


      {/* 🔥 TÍTULO DO SUBMENU */}
      <Text style={styles.relatedTitle}>Related subcategories</Text>


      {/* 🔥 SUBMENU COM ROLAGEM HORIZONTAL */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.submenuScroll}
        style={{ marginBottom: 0 }}
      >
        {submenuItems.map((item, index) => {
          const isActive = selected === item;

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.submenuButton,
                isActive && styles.activeButton
              ]}
              onPress={() => setSelected(item)}
            >
              <Text
                style={[
                  styles.submenuText,
                  isActive && styles.activeText
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

 {/* BANNERS EXTRAÍDOS PARA OUTRO ARQUIVO */}
        <BannerCategoriaSub />

      {/* RECENTLY VIEWED */}
     <View style={styles.espacosubir}>
  <RecentlyViewed />
</View>

      {/* PRODUTOS RECENTES */}
      <ProdutosRecentes />
      
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },

  title: { fontSize: 22, fontWeight: "700" },

  /* 🔥 Título do submenu */
  relatedTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
    marginTop: 15,
    marginBottom: 8,
    marginLeft: 15,
  },

  /* SUBMENU */
  submenuScroll: {
    paddingLeft: 15,
    paddingRight: 5,
  },

  submenuButton: {
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 12,
    height: 30,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    justifyContent: "center",
    marginRight: 10,
    top:5,
  },

  submenuText: {
    color: "#444",
    fontWeight: "500",
    fontSize: 13,
  },

  /* SELECIONADO */
  activeButton: {
    backgroundColor: "#ff0000ff",
    borderColor: "#ff0000ff",
  },

  activeText: {
    color: "#fff",
  },
  espacosubir: {
  marginTop: -530,  
  paddingBottom: 0, 
  marginBottom: 0,  
}
});

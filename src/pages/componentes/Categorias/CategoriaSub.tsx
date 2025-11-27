import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../@types/navigation"; 
import ProdutosRecentes from '../../Home/ProdutosRecentes';
import RecentlyViewed from "../../componentes/RecentlyViewed";
import BannerCategoriaSub from "./BannerCategoriaSub";
import MenuBottom from "../../Home/MenuBottom";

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
        
        {/* Botão voltar */}
         <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  style={styles.backButton}
                >
                  <Ionicons name="chevron-back" size={24} color="#111" />
                </TouchableOpacity>

        {/* Título */}
        <Text style={styles.title}>{title}</Text>

        {/* 🔥 INFO À DIREITA (como na imagem) */}
        <View style={styles.infoRight}>
          <View style={styles.infoRow}>
            <Ionicons name="star-outline" size={16} color="#555" />
            <Text style={styles.infoText}>1104 in Highlights</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="pricetag-outline" size={16} color="#555" />
            <Text style={styles.infoText}>886 at a lower price</Text>
          </View>
        </View>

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
        <View style={styles.espacosubir}>
        <BannerCategoriaSub />
</View>
      {/* RECENTLY VIEWED */}
     
  <RecentlyViewed />


      {/* PRODUTOS RECENTES */}
      <ProdutosRecentes />
  <View style={styles.menuFloating}>
        <MenuBottom forceActive="Categorias" />
       </View>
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

  title: { fontSize: 22, fontWeight: "700", position: "absolute", left:75, },

  /* 🔥 Título do submenu */
  relatedTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8F8F8F",
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 15,
  },

  /* SUBMENU */
  submenuScroll: {
    paddingLeft: 15,
    paddingRight: 5,
  },

  submenuButton: {
    backgroundColor: "#ffffffff",
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 17,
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
  marginTop: -350,  
  paddingBottom: 0, 
  marginBottom: 0,  
  paddingLeft:20,
},
  infoRight: {
    flexDirection: "column",
    alignItems: "flex-end",
    position: "absolute",
    right: 15,
    top: 1,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 3,
  },

  infoText: {
    marginLeft: 4,
    fontSize: 12,
    color: "#555",
    fontWeight: "500",
  },

   backButton: {
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 8,
    borderColor: "#eee",
    borderWidth: 1,
  },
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

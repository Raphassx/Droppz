import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../@types/navigation"; 
import ProdutosRecentes from '../../Home/ProdutosRecentes';
import RecentlyViewed from "../../componentes/RecentlyViewed";
import { ScrollView } from "react-native";

type CategoriaSubRouteProp = RouteProp<RootStackParamList, "CategoriaSub">;
type CategoriaSubNavProp = NativeStackNavigationProp<RootStackParamList, "CategoriaSub">;

export default function CategoriaSub() {
  const navigation = useNavigation<CategoriaSubNavProp>();
  const route = useRoute<CategoriaSubRouteProp>();

  const { title } = route.params; 

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#111" />
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <View style={{ width: 28 }} />
      </View>

      <Text style={styles.text}>
        Subcategorias de: <Text style={styles.bold}>{title}</Text>
      </Text>
   
  <RecentlyViewed  />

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
  text: { marginTop: 20, fontSize: 16 },
  bold: { fontWeight: "bold" },
});

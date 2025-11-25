import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from "react-native";

interface Props {
  image: ImageSourcePropType; 
}

export default function VisitadoRecente({ image }: Props) {
  return (

    
    <View style={styles.containervisitado}>
    <TouchableOpacity style={styles.card}>
      {/* IMAGEM LOCAL */}
      <Image source={image} style={styles.productImage} />

      {/* TEXTOS */}
      <View style={styles.infoArea}>
        <Text style={styles.productName} numberOfLines={2}>
          Freezer Industrial Horizontal 1 Porta Mid...
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.priceCurrent}>R$ 1.142</Text>
          <Text style={styles.priceOld}>R$ 1.950</Text>
        </View>
      </View>
    </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
  flexDirection: "row",
  backgroundColor: "#fff",
  padding: 10,
  borderRadius: 25,
  alignItems: "center",
  elevation: 3,
  shadowColor: "#000",
  marginVertical: 5,
  marginHorizontal: 2,
  borderColor:'#eee',
  borderWidth:2,

  maxWidth: 260,   // 🔥 impede texto estourar
  flexShrink: 1,   // 🔥 deixa textos quebrarem dentro do card
  marginRight: 15, // 🔥 mostra parte do próximo
},

  productImage: {
    width: 85,
    height: 85,
    borderRadius: 8,
    marginRight: 12,
 
  },

  infoArea: {
    flex: 1,
    justifyContent: "center",
  },

  productName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  priceCurrent: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#D70000",
    marginRight: 8,
  },

  priceOld: {
    fontSize: 14,
    color: "#999",
    textDecorationLine: "line-through",
  },
   containervisitado: {

  padding:5,
  top:10
  },
});
